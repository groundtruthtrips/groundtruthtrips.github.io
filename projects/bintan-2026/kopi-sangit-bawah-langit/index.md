---
title: "Kopi Sangit Bawah Langit: A Self-Managed Website"
description: "A revision of an existing website for a coffee and stingless-bee farm in Bintan, now with a dashboard where the owner updates her own prices, photos and text and publishes them in one click."
image: /assets/images/bintan/photos/coffee-plantation.jpg
trip: bintan-2026
team: ["Jason", "Aswin", "Charlene"]
---

<p><a class="button button--primary" href="https://kopisangit.pages.dev/" target="_blank" rel="noopener noreferrer">Visit the Kopi Sangit website &#8599;</a></p>

## A farm website in four languages

We rebuilt the website of Kopi Sangit Bawah Langit, a coffee and stingless-bee
(kelulut) farm in Bintan. The new site speaks English, Bahasa Indonesia, Chinese
and Korean, and comes with a dashboard where the owner can maintain and edit her
own content and publish it, at a fraction of the old running cost.

## The need

The farm already had a website, but it was costly and hard to keep up to date.
It was built with Laravel and ran on a paid web host, and the yearly bill was
far higher than the site's small number of visitors called for. It was also
only in English and Indonesian, did not show product prices or pack sizes, and
said little about the farm's stingless-bee honey.

At the farm itself, tourists could only learn about the place by asking the
owner, because she was the only person there who spoke English. When she was
busy, or when several groups came at once, visitors walked through the
plantation without knowing what they were looking at.

The people most affected were the owner, who needs to change prices, photos and
text without waiting for a developer, and the farm's visitors. Many of them are
tourists from Singapore, China and Korea, and they could not read the site in
their own language. Local customers wanted clear products, prices and a quick
way to order.

Our visit to the farm showed us what the website should be about. We heard the
story of how Kopi Sangit began, saw how the farm brings stingless bees into its
coffee plantation as one ecosystem, and followed the whole process from the
coffee bushes to the roasted beans. None of this came across on the old site,
so we made it the heart of the new one.

## The project

We set out to rebuild the website, give the owner a dashboard to run it, and
move it to hosting that costs far less. We planned eleven features; the main
ones included the QR codes around the plantation, an easier way to contact the
farm and leave Google Reviews, and a reduction of hosting costs.

During the trip week we added three more: a live preview in the dashboard, a
personality quiz that suggests a coffee to each visitor, and automatic
translation of the owner's English edits into the other three languages.

Some words are deliberately left untranslated in the Chinese and Korean
versions. The owner asked us to keep certain Bahasa Indonesia words as they are,
because a translation would lose their meaning, so the site shows them in
Bahasa in every language. Moving the site to the farm's own domain,
kopisangitbintan.com, was left for after the trip.

## How the team worked

We worked with two groups: the owner of Kopi Sangit and the PBC students. The
PBC students told us what the owner had asked for in the past, so we did not
start from guesses. Together with what the owner told us herself, this helped
us cut our plans down and spend the week on what really mattered to her.

The owner stayed involved until the very end. At the handover, we went through
every change with her and she approved them. We taught her how to change the
site herself and walked her through the process until she was familiar with
it. We also showed her the full breakdown of the new hosting costs, which bring
the farm's yearly bill down from about Rp 840,000 to about Rp 210,000.

Within the team, each NUS student owned a set of features, and Jason reviewed
and merged everyone's work in a fixed order so that the three of us could work
on the same code at once.

**Jason** led the deployment, which is what makes the low running cost
possible. He moved the site off the old paid host and split it in two: the
public website is built as plain pages and served free by Cloudflare Pages,
while the owner's dashboard runs on Render. He set up Amazon S3 to store the
photos and a continuous backup of the database, and GitHub Actions to rebuild
and publish the site automatically whenever the owner presses Publish.

**Aswin** made the QR codes that are placed around the plantation, built the
clickable coffee journey, the contact section, the phone layout and lighter
pages. He also built the automatic translation, which keeps prices and photos
the same in every language and never overwrites a translation the owner
corrected by hand.

**Charlene** built the Chinese and Korean versions of the site, added prices
and pack sizes to the products, built the stingless-bee section, and designed
the personality quiz's mascots, each linked to one of the farm's coffees.

The PBC students passed on the owner's earlier requests and proofread the Bahasa
Indonesia text, so that the Indonesian site reads naturally instead of like a
machine translation.

## What the team made

<div style="display:flex;flex-wrap:wrap;gap:12px;margin:1.5rem 0">
  <figure style="flex:1 1 280px;margin:0"><img src="home.webp" alt="The Kopi Sangit home page: the farm's name over a photo of roasted coffee beans, with a menu and buttons for English, Indonesian, Chinese and Korean" loading="lazy" style="width:100%;border-radius:12px"><figcaption>The home page in English</figcaption></figure>
  <figure style="flex:1 1 280px;margin:0"><img src="zh.webp" alt="The same home page in Chinese, with the menu and buttons translated" loading="lazy" style="width:100%;border-radius:12px"><figcaption>The same page in Chinese</figcaption></figure>
</div>

**A website in four languages.** Visitors switch between EN, ID, 中文 and
한국어 at the top of the page. The site shows the farm's story, its coffees
with prices and pack sizes, the journey from bush to cup, the stingless bees,
farm activities, and contact details with a map.

**QR codes around the plantation.** Tourists no longer need the owner to
explain the farm. They scan a QR code, choose the language they want to read
in, and see information about the part of the plantation they are standing in.

**A coffee personality quiz.** A few short questions match each visitor to one
of the farm's three coffees, Regular, Dark or Excelsa, shown by its own
animated mascot. The result opens a ready-written WhatsApp message to the farm,
so ordering takes one tap.

<div style="display:flex;flex-wrap:wrap;gap:12px;margin:1.5rem 0">
  <figure style="flex:1 1 280px;margin:0"><img src="journey.webp" alt="The From Farm to Cup section with four cards: coffee bushes, manual roasting, machine roasting and stingless bees" loading="lazy" style="width:100%;border-radius:12px"><figcaption>The journey from bush to cup</figcaption></figure>
  <figure style="flex:1 1 280px;margin:0"><img src="quiz.webp" alt="The farm's key figures above the Find Your Coffee Personality quiz and its Start button" loading="lazy" style="width:100%;border-radius:12px"><figcaption>The coffee personality quiz</figcaption></figure>
</div>

**A dashboard for the owner.** The owner logs in, edits any part of the site
next to a live preview, and presses Publish. The public site updates about a
minute or two later. A list shows what she has changed since her last Publish.

**Automatic translation.** When the owner saves a change in English, it is
translated into Indonesian, Chinese and Korean for her. Prices and photos are
copied to every language automatically, any translation she has corrected by
hand is kept, and the Bahasa words she chose to keep stay as they are.

**Low running cost.** The public site is served free by Cloudflare Pages. The
dashboard runs on Render's free plan, photos and database backups are stored on
Amazon S3 for a few cents a month, and translation uses DeepL's free plan. The
farm's yearly running cost falls from about Rp 840,000 to about Rp 210,000, a
cut of 75%.

## Project materials

**Website and dashboard:** [kopisangit.pages.dev](https://kopisangit.pages.dev/),
for anyone. Try switching languages, take the quiz, and open it on a phone. The
owner's dashboard sits behind a login, so only she and the team can open it.

**Source code:**
[github.com/KopiSangit/KopiSangit.github.io](https://github.com/KopiSangit/KopiSangit.github.io),
built with Django and plain HTML, CSS and JavaScript, with over 200 automated
tests. For a future student team or a local developer who continues the site.

**Documentation:** the repository's `README.md` explains how to set up and run
the project, `DEPLOYMENT.md` explains the hosting, its costs and how to recover
it, and `WORKPLAN.md` lists every feature and who built it.

## Where it stands

By the end of the trip, the four-language website was live, the QR codes were
ready for the plantation, the owner's dashboard could edit, preview and publish
every section, and the site was deploying and backing itself up automatically.
The quiz, its mascots and the automatic translation were finished as well. The
owner tried the dashboard in front of us, but has not yet used it on her own.

A few things are still open. The translation key still has to be added to the
live dashboard to switch translation on. Some smaller fixes are written down:
accepting WhatsApp numbers typed with a leading 0, counting deleted items as
changes to publish, and a clearer message when an iPhone photo can't be
uploaded. The farm's own photos should replace the stock photos on parts of
the site, and the site should move to the kopisangitbintan.com domain.

The project does not end with the trip. We have set up a WhatsApp group with the
owner, the PBC students, our team and a technician, so that she has support if
the website ever breaks. We are also keeping access to the hosting, so that we
can continue developing the site in the near future. The repository's
documentation is written so that a future student team or a local developer can
take it forward too.

## What the team learned

Before the visit, we saw Kopi Sangit mainly as a coffee brand that needed a
better website. At the farm we learned its story, and saw that the coffee and
the stingless bees are one ecosystem, with every step from bush to bean done on
the farm. We came away seeing that the website's real job is to tell that story
to every visitor in their own language, and that the owner must be able to keep
it up herself.

The biggest challenge was the hosting. Running a real website for a real
business was new to us, so we had to learn how Cloudflare, Render, Amazon S3 and
GitHub Actions work, how they fit together, and how to keep the cost low without
risking the owner's content. Before we could change anything, we also had to
read and understand the codebase that the previous developer had left behind,
with no one to explain it to us. This made us look at software on a much bigger
scale than the small codebases we were used to from assignments: a real system
with real users, running costs and data that must not be lost.
