# Raccoon Overload on CrazyGames: step by step

Everything you need to upload is in this folder.

| File | Where it goes |
|---|---|
| `raccoon-overload.zip` | the game |
| `cover-landscape-1920x1080.png` | cover, landscape |
| `cover-portrait-800x1200.png` | cover, portrait |
| `cover-square-800x800.png` | cover, square |
| `video-landscape-1920x1080.mp4` | preview video, landscape |
| `video-portrait-1080x1620.mp4` | preview video, portrait |

## Steps

1. Go to https://developer.crazygames.com and make a developer account.
2. Open **Account > Billing** and fill in your address and tax details. CrazyGames wants this before you can submit. If you don't want to give a bank account yet, choose **Hold payments** in step 2 of that form.
3. Click **Submit a game**. Upload `raccoon-overload.zip` as an **HTML5** game.
4. Fill in the texts below, then add the 3 covers and 2 videos.
5. Use these answers:
   - **Progress save:** Yes, using the Data Module from the CrazyGames SDK. This one matters: without it, players' progress is not saved to their account.
   - **Orientation:** landscape only
   - **Devices:** computer, phone and tablet
   - **Multiplayer:** yes, online with friends. Lobby size 2 to 4. It also has a full single-player game.
   - **Chat, in-game purchases, external login:** no
6. Open the **Preview** and play 3 or 4 nights there. Check that the sound works, that you can grab things, and that your coins are still there after you reload the page.
7. Submit. The answer comes by email.

The names of the buttons can be slightly different: the form is only visible after you log in.

## Texts to copy

**Title**

Raccoon Overload

**Description**

Sneak in, stack up, get out! You are a cheeky raccoon with a big backpack and no self-control. Tiptoe through sleeping houses, pile teddies, TVs, pizzas and golden toilets on your back, and carry the wobbly tower home before anyone catches you.

Every step makes noise. First the dog wakes up, then the owner comes looking with a torch. Leave now with what you have, or grab just one more thing?

- Raccoon Rumble: rob the same house with 2 to 4 friends, ram them and grab what they drop
- 25 nights in 5 places: a cozy cottage, a supermarket, a pink villa, a museum and a castle
- A loot tower that really wobbles, and really falls
- Heists for the five pieces of the Golden Trash Can
- 16 skills to learn: meow like a cat, hide in a box, dash, slow down time and more
- Upgrades, hats, a den to decorate, a new daily heist and an endless mode

**Controls, computer**

- WASD or arrow keys: move (or hold the mouse button)
- Shift: run (faster, but louder)
- Space or click: grab
- Q: smoke bomb, F: dog treat
- E, R, C, X, V: skills, once you have learned them
- P: pause

**Controls, phone and tablet**

- Drag on the screen: move (drag further to run)
- GRAB button: take things
- Round buttons: gadgets and skills

**Category:** Action or Adventure (pick the closest one)

**Tags:** raccoon, stealth, animal, funny, 3D, collecting, physics, singleplayer, multiplayer

## What happens after you submit

1. **Check.** People at CrazyGames play the game. If something is wrong, they tell you what.
2. **Basic Launch.** A small group of players gets the game for 7 to 21 days. No ads and no money yet.
3. **Full Launch.** If the numbers are good, everybody gets it and you start to earn.

The numbers they look at, and what they call good:

| Number | Good |
|---|---|
| Average play time | 10 minutes or more |
| Players who come back the next day | 10 to 15% |
| Visitors who play at least 1 minute | 80% or more |
| People who click on the cover | among the best 20% in the category |

## Good to know

- **Don't rush the first submission.** If 3 submissions in a row are refused, you have to wait 14 days. You can only have one new game in review at a time.
- **You can restart Basic Launch once,** only in the first 7 days. Use it after fixing something big.
- **Updates are easy.** Upload a new zip any time. During Basic Launch it is live at once.
- **Money.** You get a share of the ad income, only after Full Launch. The terms don't name a fixed percentage. It is paid out once you have at least 100 euros, and you pay your own taxes. Money you don't claim for about 2 years is lost.
- **The game stays yours.** It can also stay on your own website.
- **Extra 50%, if you want.** You can choose to be only on CrazyGames for the first 2 months after Full Launch. Then you earn 50% more in those months. Your own web link would probably have to go offline for that time, so ask them first.
- **It is a contract.** It runs for 1 year after Full Launch and then renews every year. To stop, email developer-relations@crazygames.com at least 1 month before the year ends.
- **You promise the game is original.** If somebody proves something was copied, you are responsible, not CrazyGames. The characters, sounds and houses were made for this game. The 3D engine and the two fonts are free to use, and their licences are inside the zip. The game was made with AI help; the terms don't mention AI, but if they ask, just say so.
- **Under 18?** The terms don't give a minimum age, but this is a contract with tax details. Let a parent read it and make the account with you.
- **Don't call it a kids' game.** The CrazyGames audience is 13 and older, and they refuse games made for kids.
- **Multiplayer uses a free service.** PeerJS helps friends find each other by code, then they are connected directly. It costs nothing, but nobody promises it is always online, and some school or office networks block it. If the game gets big, a paid server is the next step.
- **Keep it clean.** No links to other sites, no other ads, no own fullscreen button. The game follows all of this now.

## What the CrazyGames version does

- Saves progress to the player's CrazyGames account
- Asks for a short ad between nights, never during a night and never in a player's first nights. CrazyGames shows at most one every 3 minutes, and none during Basic Launch
- Goes quiet during ads, and when the player mutes the CrazyGames website
- Shows the CrazyGames invite button when you are in a party, and uses players' CrazyGames names
- Tells CrazyGames when someone is playing and how far they are
- Works normally when ads are blocked or the CrazyGames toolkit does not answer

Not included: "watch a video for a reward" buttons. They are not needed to publish, and during Basic Launch they would do nothing (CrazyGames refuses buttons like that). They can be added for Full Launch.
