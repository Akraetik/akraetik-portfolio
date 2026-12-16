# Put akraetik.com on AWS

Same setup as your other sites: a private S3 bucket, CloudFront in front of it with HTTPS, and a GitHub Actions workflow that uploads the site on every merge to `main`.

You do these steps once. After that, merging a PR is the whole deploy.

## 1. Make the GitHub repo

Create a private repo, for example `Akraetik/akraetik-com`. If you pick another name, use it in step 4 as `GitHubRepo`.

## 2. Get the HTTPS certificate

1. Open **AWS Certificate Manager** and switch the region to **us-east-1 (N. Virginia)**. CloudFront only takes certificates from there.
2. **Request** a public certificate for `akraetik.com` and `www.akraetik.com`. Pick DNS validation.
3. ACM shows one CNAME record per name. Add them where akraetik.com's DNS lives. In Namecheap that's **Domain List > Manage > Advanced DNS**. Use only the part of the record name before `.akraetik.com` as the Host.
4. Wait until the certificate says **Issued**. Copy its ARN.

## 3. Check for the GitHub sign-in provider

danielmckinlay.com already deploys from GitHub, so this account may have it.

Open **IAM > Identity providers**. If `token.actions.githubusercontent.com` is listed, copy its ARN. If not, leave it. The template makes one.

## 4. Create the stack

1. Open **CloudFormation** in the region you use for your other sites. Choose **Create stack > With new resources**.
2. Upload `infra/akraetik-com.yml`. Name the stack `akraetik-com`.
3. Fill in:
   - `CertificateArn`: the ARN from step 2
   - `GitHubRepo`: your repo, like `Akraetik/akraetik-com`
   - `ExistingOidcProviderArn`: the ARN from step 3, or empty
   - Leave the rest as they are.
4. On the last page, tick the box that says CloudFormation may create IAM resources. That box is yours to tick. It allows the deploy role.
5. Wait for **CREATE_COMPLETE**. CloudFront is the slow part.
6. Open the **Outputs** tab. Keep it open for the next two steps.

## 5. Tell GitHub where to deploy

In the repo, open **Settings > Secrets and variables > Actions > Variables** and add four repository variables:

| Name | Value |
| --- | --- |
| `AWS_ROLE_ARN` | `DeployRoleArn` from Outputs |
| `AWS_REGION` | The region you made the stack in, like `us-west-2` |
| `S3_BUCKET` | `BucketName` from Outputs |
| `CLOUDFRONT_DISTRIBUTION_ID` | `DistributionId` from Outputs |

None of these are secrets. The role only works for pushes to `main` in your repo.

## 6. Point the domain at CloudFront

Use `DistributionDomainName` from Outputs. It looks like `d1234abcd.cloudfront.net`.

**In Namecheap (Advanced DNS):**
- `ALIAS Record`, Host `@`, Value `d1234abcd.cloudfront.net`
- `CNAME Record`, Host `www`, Value `d1234abcd.cloudfront.net`
- Remove any parking page records for `@` and `www` first.

**In Route 53 instead:** make `A` and `AAAA` alias records for `akraetik.com` and `www.akraetik.com` that point to the CloudFront distribution.

## 7. Deploy

Merge to `main`, or open **Actions > Deploy to AWS > Run workflow**. When it goes green, open https://akraetik.com.

The workflow warns, without failing, when `[PLACEHOLDER]` text is still in the site. The warning lists each one.

## How it fits together

- The bucket is private. Only CloudFront can read it.
- `www.akraetik.com` redirects to `akraetik.com`.
- `/portfolio/` and `/channels/` serve their `index.html`.
- Missing pages show `404.html`.
- Pages are uploaded with no browser caching. Other files cache for an hour. Each deploy clears the CloudFront cache.
- CloudFront's always-free tier covers 1 TB of traffic and 10 million requests a month. S3 storage for a site this size costs pennies.

## Taking it down

Delete the `akraetik-com` stack. The bucket stays on purpose so nothing is lost. Empty and delete it by hand if you want it gone.
