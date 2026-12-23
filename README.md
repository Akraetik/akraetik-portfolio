# akraetik.com

Daniel McKinlay's creative video portfolio. Six topics: Airsoft, Humor, Travel, Faith, Music and Tech.

Plain HTML, CSS and JavaScript. No build step and no packages.

## See it on your computer

```
cd site
python3 -m http.server 8080
```

Then open http://localhost:8080. Opening `index.html` straight from the folder won't work, because the pages use links that start with `/`.

## Where things live

| Path | What it is |
| --- | --- |
| `site/index.html` | Home page |
| `site/js/data.js` | Topics, channels and videos. The one file to edit for content. |
| `site/js/common.js` | Helpers every page uses, plus the topic icons |
| `site/js/home.js` | Home page cards, headline colors and the featured video |
| `site/js/latest.js` | Latest posts, loaded from akraetik.life |
| `site/img/portrait.jpg` | About photo |
| `site/portfolio/index.html` | Portfolio page: one row per topic |
| `site/js/portfolio.js` | Topic checks, series buttons and the rows |
| `site/channels/index.html` | Channels page: a tab per topic |
| `site/js/channels.js` | Topic tabs and channel links |
| `site/css/base.css` | Colors, header, footer and buttons |
| `site/css/home.css` | Home page styles |
| `site/css/portfolio.css` | Portfolio styles |
| `site/css/channels.css` | Channels styles |
| `site/contact/index.html` | Contact page: the message form |
| `site/js/contact.js` | Sends the form to the contact API |
| `site/css/contact.css` | Contact styles |
| `infra/akraetik-com.yml` | AWS setup: S3, CloudFront and the deploy role |
| `infra/contact-form.yml` | AWS contact form: API, Lambda and SES |
| `.github/workflows/deploy.yml` | Uploads the site to AWS on every merge to `main` |
| `DEPLOY.md` | One-time AWS steps |

## Topic order

Topics sort by how many videos each one has in `data.js`. Most videos goes first. The first four topics color the words Create. Iterate. Post. Learn.

## Latest posts

The Latest section loads `https://akraetik.life/feeds/akraetik-com.js`, named in `data.js` (`site.feedUrl`). akraetik.life writes that file each time you send a post to akraetik.com. It shows the three newest posts. Until akraetik.life is live, the section says new posts will show up there.

## Featured video

Set `featured` in `data.js` to one video. Leave it as `null` to show the newest video. With no videos yet, the home page shows a "coming soon" frame.

## Adding a video

Add one line to `videos` in `site/js/data.js`. The comment above the list shows every field. A YouTube video only needs its id for the thumbnail. A Rumble video needs a `thumb` link if you want a picture. The row, the newest badge and the topic order all update on their own.

Links like `/portfolio/?topics=music` or `/portfolio/?topics=music&series=Worship` open the portfolio with those choices made.

## Adding a channel

Each topic in `site/js/data.js` has a `channels` list. Fill in `name` and `url`. A channel with no `url` shows "Link coming soon". Add more lines for more channels on the same topic.


## Contact

The Contact page has a form that emails you. It posts to a small AWS API set up by `infra/contact-form.yml` (DEPLOY.md step 8).

- `site.contactFormUrl` in `data.js`: the form's address. Left empty, the page shows your email in place of the form.
- `site.contactEmail`: shown on the Contact page and as an "Email me" button on the home page. Empty it to hide it.

The form only works on akraetik.com itself. A local preview shows the form, but the API refuses posts from localhost.

## Deploying

Every merge to `main` uploads `site/` to S3 and clears the CloudFront cache. The one-time AWS setup is in [DEPLOY.md](DEPLOY.md).

## Before launch

Search the site for `[` to find placeholders. The deploy workflow lists them too. Right now they are the series names in `data.js` marked `[SERIES NAME]`. They stay hidden on the site until you replace them. Channel links that are still empty show "Link coming soon" on their own.
