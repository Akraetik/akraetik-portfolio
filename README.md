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
| `site/css/base.css` | Colors, header, footer and buttons |
| `site/css/home.css` | Home page styles |

## Topic order

Topics sort by how many videos each one has in `data.js`. Most videos goes first. The first four topics color the words Create. Iterate. Post. Learn.

## Latest posts

The Latest section loads the feed named in `data.js` (`site.feedUrl`) from akraetik.life. Check that the feed file name and its field names match what akraetik.life publishes. `js/latest.js` lists the names it accepts.

## Featured video

Set `featured` in `data.js` to one video. Leave it as `null` to show the newest video. With no videos yet, the home page shows a "coming soon" frame.
