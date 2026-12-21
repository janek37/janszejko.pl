---
title: Story Engine Viewer
description: A React app for viewing archived data of a defunct cooperative branching narrative engine.
image: /images/viewer-main.png
imageAlt: Story Engine Viewer displaying the list of stories
order: 1
---

# Story Engine Viewer

While I was digging through Ryan North's [Dinosaur Comics](https://qwantz.com) archives (as you do),
I noticed something peculiar: [one comic strip](https://qwantz.com/20040902.html) linked to
*qwantz.com/storyengine/index.asp?pos=aabaaaaeca* – a link long since dead, but definitely intriguing.
The address suggested some kind of story engine, with position encoded as a string of letters.

![Dinosaur Comics #383](/images/comic2-415-2.png)

The comic was about T-Rex's spooky story, *The Man Who Died And Came Back As A Ghost*. His friend Utahraptor
suggested that his story might be a [CYOA book](https://en.wikipedia.org/wiki/Gamebook).
T-Rex ran with the idea – only to let the readers decide whether they're spooked or terrified.

It turned out the Wayback Machine had archived the link – and it revealed a short passage of text and options
for continuing the story - a typical hypertext fiction interface. In fact, this node is almost exactly T-Rex's story:
*The Man Who Died And Came Back As A Ghost*, with only slightly different choices:
“Click here if you're scared”/“Click here if you're spooked”.

![Story Engine screenshot - ghost story](/images/story-engine-2004-ghost.png "Archived page from September 2004")

And the link targets of these options are very similar URLs, with just one letter appended: *?pos=aabaaaaecaa* or *?pos=aabaaaaecab*, depending on the choice.
That is where the letter-string position codes come from – they describe the choices made so far.

The Wayback Machine also preserved the main page and the About page, where we can learn that Story Engine is a multi-author system
for creating branching stories. One person writes a node with a story passage, ending with a set of choices, and other people
can create new nodes to describe what happens when one of the choices is selected.

After some more digging, I found Ryan's [LiveJournal post](https://qwantz.livejournal.com/3664.html?noscroll)
from January 10, 2004 advertising it:

> I'm interested to see how this works. I've used it with friends and it's great, but with the whole internet??
> We will see! I consider this to be an EXPERIMENT.

The Wayback Machine archived nearly 1,400 nodes. Ryan North himself contributed around 80 of them.
I played with them for a while, but it wasn't a great experience:
each page took some time to load, and it was easy to lose track of the narrative while exploring different choices.
That's why I decided to build my own viewer.

## What I Built

The first step was to extract as much of the surviving data as possible. I'd asked Ryan, but he didn't have an easily
accessible backup. The only other option was to scrape the Wayback Machine. It took a while, but no real surprises.

![Story Engine viewer](/images/viewer-ghost.png)

Next, I implemented [a simple interactive viewer in React](https://github.com/janek37/story-engine).
It loads all the data from a static JSON file up front
(it's less than 1 MB, so no big deal). The interface is inspired by Twine. You can try the demo
[here](https://janek37.github.io/story-engine/) – it includes just a few initial nodes.

As the reader progresses through the story, previous passages and selected choices remain visible,
and there's an option to go back and try a different path. Previously visited nodes are marked in a different
color, and fully explored ones get a check mark. The viewer itself isn't particularly exciting – the point is not to get
in the way of the stories.

## Closing Thoughts

Needless to say, the stories are as chaotic as can be, and the quality of the writing varies a lot. Sometimes even the writers
themselves lost the thread and referenced events from parallel paths. Nevertheless, I had fun reading them nearly 20 years later,
in late 2023. Besides Ryan, another notable author, *levelhead*, created nearly 80 high-quality nodes.

According to Ryan's LiveJournal, he had created Story Engine a few years before putting it online.
Judging by the surviving Wayback Machine snapshots, it was live for a little over a year, until the second half of January 2005.
Ryan told me that interest had died down a while before that.
Then came a message promising that it would be back in February. The deadline kept shifting until the message settled on
“we should be back up by the end of February!” and stayed that way for more than a year.

After that, Error 404 Not Found, clearly waiting for someone to find it.
