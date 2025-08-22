const { App } = require('@slack/bolt');

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET
});

app.event('app_home_opened', async ({ event, client }) => {
  try {
    await client.views.publish({
      user_id: event.user,
      view: {
        type: 'home',
        blocks: [
          {
            type: 'section',
            text: {
              type: 'mrkdwn',
              text: '*🔥 Free Robux & Roblox Codes 🔥*\nGet legal ways to earn Robux safely!'
            }
          },
          {
            type: 'actions',
            elements: [
              {
                type: 'button',
                text: {
                  type: 'plain_text',
                  text: '🔗 Get Free Robux Guide'
                },
                url: 'https://minecraftspe.com/best-legal-ways-free-robux-roblox-gift-cards-2025/'
              }
            ]
          },
          { type: 'divider' },
          {
            type: 'section',
            text: {
              type: 'mrkdwn',
              text: '*What is Robux?*\nRobux is the virtual currency in Roblox, used to buy skins, accessories, and premium features. It’s essential for customizing your experience.'
            }
          },
          {
            type: 'section',
            text: {
              type: 'mrkdwn',
              text: '*Best Legal Ways to Get Free Robux:*\n1️⃣ Roblox Affiliate Program\n2️⃣ Selling Game Passes in your own games\n3️⃣ Roblox Premium Stipend\n4️⃣ Microsoft Rewards\n\nAvoid hacks or generators—they can get you banned!'
            }
          },
          {
            type: 'section',
            text: {
              type: 'mrkdwn',
              text: '*Tips & Warnings:*\n✅ Use official Roblox methods\n✅ Never share your password\n✅ Report scam links immediately'
            }
          },
          { type: 'divider' },
          {
            type: 'context',
            elements: [
              {
                type: 'mrkdwn',
                text: 'Created by *Free Robux Roblox Free Codes* App'
              }
            ]
          }
        ]
      }
    });
  } catch (error) {
    console.error(error);
  }
});

(async () => {
  await app.start(process.env.PORT || 3000);
  console.log('⚡️ Free Robux Slack App is running!');
})();