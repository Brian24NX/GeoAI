# MVRL final talk: prompter (Mon Dec 14, 4:00–5:00 pm, McKelvey 1037, in person)

**Monday at a glance:** 2:00–2:40 Diane Miller (Zoom) → 3:00 Prof. Li (Idaho, Zoom) → **4:00 MVRL Mentored Students Presentation (this talk)**. Take the Li call somewhere close to McKelvey. At about 3:45, say: *"I have a presentation at 4:00, so I need to head over soon. Thank you so much for your time, Professor Li."* Be in the room by 3:55.

**The session:** five presenters (Ariana, Brian, Sixing, Vincent, Marco) in one hour, with Eric Xing organizing. Prof. Jacobs will be there, and Danni and Tianyi may come. You get about 8 minutes plus a few questions. The course asked for a high-level talk that is easy to follow.

**Bring:** your laptop and its charger, an HDMI / USB-C adapter, and the PDF copy (`final_report/Zhou_Final_Presentation.pdf`) on the laptop and on your phone in case the .pptx won't open on the room computer.

*10 main slides plus 3 backup (slides 11–13, only for questions). This script is about 800 words: around 6 minutes read aloud, or 8–9 in your own words with pauses. The times below assume 8–9 minutes. If you're running long, say less on slides 2 and 3: the results (slides 5–8) matter most. Look at the room after each big number.*

## Slide 1: Does Remote Sensing Beat the Trail Map? (0:00)
Hi everyone, I'm Brian. My project asks one question: for a trail nobody has recorded, what predicts how fast people hike it better, the tags on the trail map or terrain measured from elevation data?
I worked with Danni Beaulieu and Tianyi Gao, and Prof. Jacobs is my advisor.

## Slide 2: How long will this hike take? (0:20)
Knowing how long a hike takes matters for search and rescue, for fire crews, and for the times trail apps show you.
The standard tool is still Tobler's formula from 1993. It uses only the slope, and it was built from a few published numbers, not real hikes.
There are two ways to know more about a trail. The trail map: volunteers tag difficulty and surface, but very unevenly. The difficulty tag is on anywhere from 1 to 96 percent of trail, depending on the region. Or remote sensing: lidar elevation, land cover and photos, which cover every trail.
So my question is: which one works better in a region the model has never seen? That matters most, because most trails have never been recorded.

## Slide 3: What I did (1:20)
Three steps.
First, I collected public GPS hikes from OpenStreetMap in 16 mountain regions and cut them into about 285 thousand 50-meter pieces of trail, each with its walking speed. *(Point at the map: circle size is hours of hiking.)*
Second, I described each piece in two ways: with the tags from the trail map, and with terrain measured from lidar elevation, plus land cover, satellite data and photos.
Third, the test: train on 15 regions and predict the one left out, for all 16.

## Slide 4: How it works: inputs, models, score (2:20)
Each 50-meter piece gets its inputs: the slope, the map tags, twelve terrain measures from lidar elevation, land cover, Google's AlphaEarth satellite embeddings, and lidar vegetation.
Then the models, trained on 15 regions. The reference is Tobler's curve refitted to real hikes, slope only. The additive model and boosted trees add one input group at a time. And learned Tobler is a small network that reads the terrain and outputs Tobler's own constants, so every trail piece gets its own speed curve.
Each model predicts a range of speeds, not just one number, and I score it with CRPS on the 16th region, as a percent better than the reference curve.

## Slide 5: Tobler is too fast, and wrong downhill (3:20)
First result: Tobler's formula is off.
Real hikers peak around **4.2 km/h** on level trail, not 6. *(Pause.)*
In unseen regions, Tobler scores almost **12 percent worse** than the refitted curve, and it's worse in every one of the 16 regions.
And on the right: for the same hiker on the same trail, out and back, going downhill is only **8 to 24 percent** faster than going up, not the 42 percent Tobler implies.

## Slide 6: Terrain transfers; map tags much less (4:20)
This is the main result, all in regions the model never saw.
Map tags help by less than one percent. Land cover actually hurts. AlphaEarth, Google's satellite embeddings, 64 numbers for every 10-meter spot, helps about half as much as terrain.
Terrain helps most: **2 to 3 percent**, and it beats map tags in **14 of the 16** regions. *(Pause.)*
Why? Terrain is the trail's real shape: steep, rocky trail slows people the same way everywhere. Tags depend on who mapped the area.
I also tried aerial photos. They help in places the model already knows, but not in new ones, because trees often hide the trail.

## Slide 7: Pace on every White Mountains trail (5:50)
Here's what this looks like in practice. I made a simple hiking formula with one extra terrain input, fit it on the other 15 regions, and predicted a pace for every trail in the White Mountains: **3,369 kilometers**, and **77 percent** of it nobody in my data ever hiked.
Red means slower than Tobler, which is most of the trail. Blue means a bit faster, on the very steepest pitches.

## Slide 8: Over a whole hike, the hiker matters most (6:50)
Last result, over whole hikes.
Predicting the total moving time from slope alone is off by **13.5 percent**; terrain brings that to 13.1.
But if you know how fast this hiker walked the first kilometer, the error drops to **9.9 percent**, and **9.3** with both.
So the person hiking matters more than the trail, and terrain still adds a little on top.

## Slide 9: Takeaways (7:50)
To sum up, four things.
Tobler's formula is too fast, and it overstates the downhill speed-up.
Terrain from elevation data works in regions the model never saw; map tags much less.
Photos and satellite embeddings mostly recognize the place, so they don't carry over.
And over a whole hike, the hiker's own pace matters most.
Next: the paper is going to IGARSS 2027. After that, I'd like to start from terrain and adapt to the hiker as they walk, and test outside North America.

## Slide 10: Thank you! Questions? (8:40)
Thank you. Thanks to Danni and Tianyi, to Prof. Jacobs, and to Jonathan Lin for the lab's trail data. I also used Claude, an AI assistant, for much of the code and for drafting the paper, report and these slides.
I'm happy to take questions.

---

## Questions you might get

**Why does terrain transfer but tags don't?**
Terrain is the trail's real shape, and steep, rocky trail slows people the same way everywhere. Tags depend on who mapped the area, so some regions have them and some don't.

**Why is the gain only 2 to 3 percent?**
GPS noise and the hiker take up most of the variation. Over whole hikes, the person matters more than the trail. *(Slide 8.)*

**Why not imagery?**
It mostly recognizes the place, so it helps in known regions but not in new ones. When I checked 20 photos by hand, I could see the trail in only 7. *(Backup slide 12.)*

**What is CRPS?**
Think of it as mean absolute error for a whole predicted distribution: it rewards a good center and an honest spread together. Every score is a percent better than the refitted slope curve.

**How do you handle stops?**
A GPS point counts as a stop when the point 60 seconds later is within 10 meters, so the speeds are moving speeds. The stop rule is one of the things I'd improve next.

**Does it need lidar? What about coarser elevation?**
Averaging the 5 m grid to 10 m keeps the whole gain, and 30 m keeps most. But the free global radar elevation model sees the top of the forest, not the ground, and then terrain no longer beats tags. *(Backup slide 12.)*

**Is one region driving the result?**
No. Terrain beats tags in 14 of 16 held-out regions. Yosemite is the one loss and the North Shore is a tie. *(Backup slide 11.)*

**Why did Yosemite lose?**
I haven't looked into it yet; it's one I'd check next. *(Don't guess a reason.)*

**What does learned Tobler add?**
It's a small network, 19 inputs to 32 to 32 to 5, that outputs Tobler's own constants for each piece of trail, so you can still read what it learned. *(Backup slide 13.)*

**How much did Claude do?**
Claude wrote most of the code and drafted the writing. I chose the direction and the regions, decided what to test and what to drop, did the hand checks, and reviewed the results.

**What's next?**
Measure distance along the trail instead of between GPS points, improve the stop rule, adapt to the hiker as they walk, and test outside North America.

*If a question goes past what you know, it's fine to say: "Good question. I haven't tested that, but it's a good next step."*

---

## After the session: the IGARSS paper (to Prof. Jacobs, not in the 8 minutes)
"The IGARSS paper is finished. I've gone over it with Danni, and I plan to submit around January 8. Could you read it before then? And are you still okay presenting it in Reykjavík?"

## Before you go in
- Practice once with a timer; aim for 8 to 9 minutes.
- Open the deck in Presenter View and check that slide 7's map shows.
- Slides 11–13 are backup: skip them unless a question needs one.
