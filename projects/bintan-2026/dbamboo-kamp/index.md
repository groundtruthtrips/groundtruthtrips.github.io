---
title: "D'Bamboo Kamp: Experiment and Cek Daun"
description: "Two free tools for D'Bamboo Kamp in Bintan: Experiment, a website for recording crop trials and comparing treatments, and Cek Daun, a phone app that checks leaf photos, even offline."
image: /assets/images/bintan/photos/day9-bamboo-3.jpg
trip: bintan-2026
---

<p>
  <a class="button button--primary" href="https://dbamboo-kamp.web-workspaces.workers.dev/about" target="_blank" rel="noopener noreferrer">About Experiment &#8599;</a>
  <a class="button button--secondary" href="https://dbambookamp.github.io/cek-daun/app/" target="_blank" rel="noopener noreferrer">Open Cek Daun &#8599;</a>
</p>

*Experiment holds the farm's own records, so only staff whose Google account
the farm has registered can sign in. Its screenshots below use fictional demo
data. Cek Daun is open to anyone.*

## Two tools for one farm

The team built two separate tools for D'Bamboo Kamp. **Experiment** is a
website where farm staff record crop trials, score each plant at each growth
stage and compare treatments. **Cek Daun** is a phone app that estimates from
one photo whether a leaf looks healthy, without sending the photo anywhere.

## The need

D'Bamboo Kamp wanted a consistent way to try out growing practices and see
which one works. The owner asked for every plant to be judged on the same three
measures: production, trunk and leaf. Staff also needed a quick first look at
whether a plant's leaves look healthy, out in the plantation where the internet
connection is patchy.

Both tools had to keep working after the students left. That meant no monthly
fees, no server for the farm to look after, and text in both English and
Bahasa Indonesia.

## The project

The owner agreed to two separate tools: a website without AI for running
trials, and an AI leaf checker. The two are not linked, so each can be used,
changed or retired on its own.

For the trip, the team set out to make both tools usable by farm staff, test
them with the owner, and hand them over with notes on how to keep them running.

## How the team worked

On the first visit to D'Bamboo Kamp, the owner toured the farm with the team,
and the team sat down with the owner to check what each tool needed to do. It
presented both tools in class twice, then returned to the farm to show them to
the owner. There, the team and the owner chose leaves together and tested the
leaf checker on the farm's plants.

Each tool has a decision log that records what was decided with the owner, why,
and which questions are still open for the owner.

<div style="display:flex;flex-wrap:wrap;gap:12px;margin:1.5rem 0">
  <figure style="flex:1 1 260px;margin:0"><img src="{{ '/assets/images/bintan/photos/thumbs/day4-bamboo-kamp-project-ideas.jpg' | relative_url }}" alt="Students crowded around a small café table with the owner, looking at a phone together over cups of tea and a plate of fried tapioca" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Checking the owner's requirements</figcaption></figure>
  <figure style="flex:1 1 260px;margin:0"><img src="{{ '/assets/images/bintan/photos/thumbs/day8-bamboo-experiments.jpg' | relative_url }}" alt="An NUS student pointing at a wall screen showing a D'Bamboo Kamp results page, on a slide titled The sample groups differed by 16.3 points" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Presenting results from Experiment</figcaption></figure>
  <figure style="flex:1 1 260px;margin:0"><img src="{{ '/assets/images/bintan/photos/thumbs/day9-bamboo-1.jpg' | relative_url }}" alt="An NUS student showing a laptop to the owner of D'Bamboo Kamp at a round table in the restaurant, with a PBC student watching" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Showing the project to the owner</figcaption></figure>
  <figure style="flex:1 1 260px;margin:0"><img src="{{ '/assets/images/bintan/photos/thumbs/day9-bamboo-2.jpg' | relative_url }}" alt="The owner of D'Bamboo Kamp holding up a plant leaf in a bamboo-edged bed while an NUS student holds a phone ready" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Choosing leaves to check with the owner</figcaption></figure>
</div>

<!--
  For the team: add who did what, for example what the NUS and PBC students each
  contributed, and how the owner's feedback changed the tools.
-->

## What the team made

### Experiment

A website for crop trials. Administrators set up crops and experiments, staff
score the plants on their phones, and the website compares the treatments.

<div style="display:flex;flex-wrap:wrap;gap:12px;margin:1.5rem 0">
  <figure style="flex:1 1 130px;max-width:220px;margin:0"><img src="experiment-templates.webp" alt="The Add crop screen listing templates for pineapple, durian, banana, jackfruit and papaya, each with weights for production, trunk and leaf" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Start from a Bintan crop</figcaption></figure>
  <figure style="flex:1 1 130px;max-width:220px;margin:0"><img src="experiment-weights.webp" alt="The pineapple crop page with two running experiments, Mulch and No mulch, and the scoring weights 55% production, 15% trunk and 30% leaf" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Set what counts, and how much</figcaption></figure>
  <figure style="flex:1 1 130px;max-width:220px;margin:0"><img src="experiment-score.webp" alt="The scoring form for plant A-01 at the vegetative stage, with a 0 to 100 field and an N/A box for each measure" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Score each plant from 0 to 100</figcaption></figure>
  <figure style="flex:1 1 130px;max-width:220px;margin:0"><img src="experiment-score-id.webp" alt="The same scoring form in Bahasa Indonesia, with the button Simpan, lalu A-02" loading="lazy" style="width:100%;border-radius:12px"><figcaption>In English or Indonesian</figcaption></figure>
</div>

**Crop templates.** Six fruit crops recorded in Bintan's production data come
ready to adapt: pineapple, durian, banana, jackfruit, papaya and mango. Each
crop is scored on production, trunk and leaf. Administrators set the weights,
write what staff should check, and describe what a score of 0, 50 and 100
looks like. Changing the rules creates a new version, so earlier scores keep
their meaning.

**Scoring in the field.** Each plant gets one score per growth stage:
baseline, vegetative, flowering, harvest and final review. Staff enter 0 to
100 for each measure, and the website applies the crop's weights. When fruit
is too young to judge, staff mark production N/A, and the other measures carry
the full weight.

<div style="display:flex;flex-wrap:wrap;gap:12px;margin:1.5rem 0">
  <figure style="flex:1 1 130px;max-width:220px;margin:0"><img src="experiment-stages.webp" alt="The Mulch experiment page with its comparison group, dates, scoring version, and progress for each growth stage" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Track each growth stage</figcaption></figure>
  <figure style="flex:1 1 130px;max-width:220px;margin:0"><img src="experiment-results.webp" alt="Results declaring Mulch the clear winner, 16.3 points ahead of No mulch, above a bar chart of the mean scores with 95% intervals" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Compare treatments</figcaption></figure>
  <figure style="flex:1 1 130px;max-width:220px;margin:0"><img src="experiment-team.webp" alt="The Staff access page with a form to register a staff member's sign-in email, the registered accounts, and buttons to download the data" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Staff access and copies of the data</figcaption></figure>
</div>

**Fair comparisons.** Results compare only treatments in the same comparison
group, for the same crop, scoring version and growth stage. The website shows
each treatment's mean score, its spread and a 95% interval. It names a clear
winner only when the lead is at least 10 points and the interval for the
difference stays above zero; otherwise the result counts as inconclusive.

**For the owner.** Staff sign in with their Google account once the owner has
registered their email. The owner can download the scores as a spreadsheet for
Excel or Google Sheets, and a full backup for restoring the records. The
website reminds administrators when the last full backup is more than 30 days
old. It runs on free Cloudflare plans, so there is no monthly fee.

### Cek Daun

A phone app that checks leaf photos. It runs in the phone's browser, and after
a first download on Wi-Fi it works without internet. Photos never leave the
phone.

<div style="display:flex;flex-wrap:wrap;gap:12px;margin:1.5rem 0">
  <figure style="flex:1 1 130px;max-width:220px;margin:0"><img src="cek-plants.webp" alt="The Check leaves screen with buttons for coffee, tomato, chili, mango, guava, citrus and other plants, a check type menu, and buttons to take or choose photos" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Pick the plant and the check</figcaption></figure>
  <figure style="flex:1 1 130px;max-width:220px;margin:0"><img src="cek-result.webp" alt="The result for one coffee leaf with rust: 2.1% healthy, 97.9% stressed or damaged, and under 0.1% chance that the photo is not a leaf" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Healthy or stressed, in percent</figcaption></figure>
  <figure style="flex:1 1 130px;max-width:220px;margin:0"><img src="cek-batch.webp" alt="Results for a batch of coffee leaves: a leaf with red spider mite at 0.9% healthy and a healthy leaf at 93.8% healthy" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Check a batch at once</figcaption></figure>
  <figure style="flex:1 1 130px;max-width:220px;margin:0"><img src="cek-batch-id.webp" alt="The same batch results in Bahasa Indonesia, under the heading Skor kecocokan" loading="lazy" style="width:100%;border-radius:12px"><figcaption>In English or Indonesian</figcaption></figure>
</div>

**Choose the plant.** Coffee, tomato, chili, mango, guava and citrus each have
their own trained check. *Other plants* covers the rest, as an experimental
option.

**Two checks.** The *Quick check* is a 2.6 MB download. The *Detailed
check* is about 100 MB and is the only option for Other plants.

**A first look, not a diagnosis.** The app first checks that the photo is sharp
and well lit, then estimates how likely the leaf is to look healthy or
stressed. It shows separately the chance that the photo contains no leaf. It
describes only what is visible, and never names a disease or suggests a
treatment.

**Batches and records.** Staff can check several photos of one plant at once
and download the results as a CSV file. The app works in English and Bahasa
Indonesia.

**How well it works.** The team tested the checks on public photo collections
from other countries. The Other plants check, for example, ranked healthy and
damaged leaves well on crops it had never seen, but it still gave 20 of 33
healthy starfruit leaves less than a 50% chance of being healthy. That is why
the app calls its answers a first look. The team has yet to measure it on
photos from the farm.

## Project materials

**Screenshots:** the Experiment screenshots use a fictional pineapple trial,
with and without mulch. The Cek Daun screenshots check coffee leaf photos from
the [RoCoLe collection](https://doi.org/10.17632/c5yvn32dzg.2) (Parraga-Alava et
al., 2019, CC BY 4.0).

**Experiment:** [the website](https://dbamboo-kamp.web-workspaces.workers.dev/about),
for registered staff. The [owner's handover note](https://github.com/ZSYUYIIE/dbambookamp-website/blob/main/docs/handover.md),
in Indonesian and English, covers signing in, adding staff and keeping
monthly copies of the data.

**Cek Daun:** [the app](https://dbambookamp.github.io/cek-daun/app/), free
for anyone to try. The [release guide](https://github.com/dbambookamp/cek-daun/blob/main/docs/releases.md)
explains how a new version is tested, published and rolled back.

**Decisions:** what was agreed with the owner, and the questions still open,
for [Experiment](https://github.com/ZSYUYIIE/dbambookamp-website/blob/main/docs/decisions.md)
and for [Cek Daun](https://github.com/dbambookamp/cek-daun/blob/main/docs/decisions.md).

**Source code:** [Experiment](https://github.com/ZSYUYIIE/dbambookamp-website)
and [Cek Daun](https://github.com/dbambookamp/cek-daun), both public on
GitHub. A web developer can pick up either one from its README.

## Where it stands

**Experiment** is online, with Google sign-in for registered staff, and the
owner has a handover note for running it. Before the first real trials, the
owner still needs to decide which crops and varieties to list, and what
counts as a score of 0, 50 and 100 for each crop.

**Cek Daun** is published as version 1.0.2. The next step is a set of labelled
leaf photos from the farm, to measure how well each check works on the farm's
own plants. A banana check has passed a test on public photos and is waiting
for the owner's decision; papaya needs farm photos first.

## What the team learned

A model can score two healthy leaves very differently when it has never seen
the crop: the published Other plants check gave a healthy durian leaf a 98%
chance of being healthy, and a healthy starfruit leaf 19%. Changing only the
background behind the same papaya leaves also changed how well the Quick check
ranked them. Both results showed the team that it needs photos from the farm
itself before trusting the numbers there.

<!--
  For the team: add what changed in your understanding of the farm's needs, and
  what was challenging about working across languages, disciplines or cultures.
  Add "team:" in the front matter above, e.g. team: ["Name A", "Name B"].
-->
