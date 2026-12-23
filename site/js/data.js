/*
  akraetik.com | site data
  This is the one file you edit to change topics, channels and videos.

  Topic order on the site follows how many videos each topic has in VIDEOS below.
  Most videos goes first. Ties keep the order written here.
  The first four topics also color the headline words on the home page.

  Text in square brackets, like the series names below, is a placeholder. It stays hidden on the site
  until you replace it with a real name. A topic with no videos says "Coming soon" on its card.
*/
window.AKRAETIK = {
  site: {
    blog: 'https://akraetik.life',
    resume: 'https://danielmckinlay.com',
    x: 'https://x.com/akraetik',
    xHandle: '@akraetik',
    // Shows an Email me button on the home page and your address on the Contact page. Leave empty to hide it.
    contactEmail: 'akraetik@gmail.com',
    // Contact form. Paste ContactFormUrl from the contact-form stack's Outputs (see DEPLOY.md).
    // Left empty, the Contact page shows your email instead of the form.
    contactFormUrl: '',
    // Feed of akraetik.life posts sent to akraetik.com. akraetik.life writes this file. See js/latest.js.
    feedUrl: 'https://akraetik.life/feeds/akraetik-com.js'
  },

  topics: [
    {
      id: 'airsoft', label: 'Airsoft', name: 'Airsoft',
      color: '#E8772E', tint: '#3A2416',
      blurb: 'Games, events and field days. Plus training series on drills, movement and small-unit tactics.',
      series: ['Games and Events', 'Training 1 | [SERIES NAME]', 'Training 2 | [SERIES NAME]', 'Training 3 | [SERIES NAME]'],
      channels: [
        { platform: 'YouTube', name: '', url: '' },
        { platform: 'Rumble', name: '', url: '' }
      ]
    },
    {
      id: 'humor', label: 'Humor', name: 'Humor',
      color: '#B7E04A', tint: '#26300F',
      blurb: 'The funny side. Bits, skits and outtakes.',
      series: ['[SERIES NAME]'],
      channels: [
        { platform: 'YouTube', name: '', url: '' },
        { platform: 'Rumble', name: '', url: '' }
      ]
    },
    {
      id: 'travel', label: 'Travel', name: 'Travel',
      color: '#2EC4B6', tint: '#0F302D',
      status: 'Coming soon',
      blurb: 'Travel vlog. Local churches and medicinal herbs and plants. Music. Culture.',
      series: ['Van Life', 'Local Churches', 'Medicinal Plants'],
      channels: [
        { platform: 'YouTube', name: '', url: '' },
        { platform: 'Rumble', name: '', url: '' }
      ]
    },
    {
      id: 'faith', label: 'Faith', name: 'Faith',
      color: '#F2C14E', tint: '#352C12',
      blurb: 'Bible study and what I am learning in the faith.',
      series: ['Bible Study', '[SERIES NAME]'],
      channels: [
        { platform: 'YouTube', name: '', url: '' },
        { platform: 'Rumble', name: '', url: '' }
      ]
    },
    {
      id: 'music', label: 'Music', name: 'Music',
      color: '#E2557F', tint: '#3A1824',
      blurb: 'Original songs, worship music and acoustic covers. Some videos teach the songs.',
      series: ['Originals', 'Worship', 'Acoustic Covers', 'Teaching Covers'],
      channels: [
        { platform: 'YouTube', name: '', url: '' },
        { platform: 'Rumble', name: '', url: '' }
      ]
    },
    {
      id: 'tech', label: 'Tech', name: 'Tech',
      color: '#6C8EF2', tint: '#1A2340',
      blurb: 'Work, tools and technical products. What I build and what I use.',
      series: ['[SERIES NAME]'],
      channels: [
        { platform: 'YouTube', name: 'Akraetik Labs', url: 'https://www.youtube.com/@AkraetikLabs' },
        { platform: 'Rumble', name: 'Akraetik Labs', url: 'https://rumble.com/user/AkraetikLabs' }
      ]
    }
  ],

  /*
    One entry per video. Newest first is worked out from the date.
      topic:     one of the topic ids above
      series:    one of that topic's series names
      title:     the video title
      date:      'YYYY-MM-DD'
      url:       link to the video on YouTube or Rumble
      youtubeId: optional. The id after watch?v= on YouTube. Gives a thumbnail on its own.
      thumb:     optional. Any image link, for Rumble videos or your own thumbnails.
      length:    optional. Like '12:34'
    Example:
      { topic: 'tech', series: 'Series name', title: 'My video title', date: '2026-12-01',
        url: 'https://www.youtube.com/watch?v=VIDEO_ID', youtubeId: 'VIDEO_ID', length: '12:34' },
  */
  videos: [
  ],

  /*
    The video at the top of the home page. Same fields as a video above.
    Leave as null to show the newest video instead.
  */
  featured: null
};
