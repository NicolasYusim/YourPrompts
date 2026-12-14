# YourPrompts

**[Try a template][demo]** · [Download 1.0.0][download] · [Watch the app in 20 seconds][walk]

<a href="https://nicolasyusim.github.io/YourPrompts/#try"><picture><source media="(prefers-reduced-motion: reduce)" srcset="docs/media/cover.jpg"><img width="100%" src="docs/media/replay.webp" alt="One template, two readers. Change the audience from customers to support staff and both mentions update."></picture></a>

**Reuse last week’s prompt for a new audience.** YourPrompts keeps a searchable template library on your computer. Find a prompt, fill in the fields offline and copy the finished text into any chat or a local model.

## Try a template

[Open Release notes][demo]. Switch **customers** to **support staff**. Both mentions change while the word limit stays at 80.

> Rewrite these notes for {{audience}} in {{limit}} words. End with one action for {{audience}}.

Choose **Copy final text** and paste the prompt above your notes. The browser sample only fills in text. It makes no model calls and saves no library. If you paste text into an external chat, that service handles what you share.

## Finding a saved prompt

In the desktop app, choose **New Prompt**, name it *Release notes*, paste the template and save it. Next week, search for “release”, open the project folder or go to your favourites. Use tags across folders and drag them into the order you prefer.

[![The Release notes template in YourPrompts. One audience field fills two mentions of support staff in the preview.](docs/media/editor.jpg)](docs/media/editor.jpg)

[Browse the library][library] · [See search results](docs/media/search.jpg) · [Compare the customer version](docs/media/customers.jpg) · [See a code review](assets/yourprompts-library.webp)

The walkthrough uses the interface from the released build in an isolated browser with fictional templates. The website demo is a separate, simplified example.

## Download

**[YourPrompts 1.0.0 release][release]** · [SHA-256 checksums](docs/SHA256SUMS.txt) · [Build and compatibility notes][download]

- **[macOS · Apple silicon][mac]** · 99.6 MB ZIP. Unzip and open `YourPrompts.dmg`. Signing and notarization are unverified.
- **[Windows · x64][win]** · 70.8 MB ZIP. Unzip to find `YourPrompts.exe`. The installer has no embedded Authenticode signature.
- **[Linux · ARM64][linux]** · 178.2 MB 7z. Extract once with 7-Zip. Choose the DEB in your package manager or allow the AppImage to run as an executable in file properties and open it.

The build information comes from the packages. Installation across platforms remains unverified. Keep OS security checks enabled. The app has a built-in tour and supports English, French and Russian.

<details>
<summary>Already have the two Linux parts?</summary>

Keep [part 1](Linux/YourPrompts.7z.001) and [part 2](Linux/YourPrompts.7z.002) together and open the first part with 7-Zip. The new release combines the same two parts into one archive.

</details>

This repository distributes application builds. [Third-party notices](THIRD_PARTY_LICENSES.txt) describe bundled components and build tools. No separate public redistribution licence for YourPrompts is listed here.

[Report an issue][issues] using a fictional example and the steps to reproduce it. Leave out credentials, private prompts and identifying paths.

---

[AI Workbench][workbench] · [Films, screenshots and captions][media] · [Download the media kit][kit]

[demo]: https://nicolasyusim.github.io/YourPrompts/#try
[library]: https://nicolasyusim.github.io/YourPrompts/#library
[download]: https://nicolasyusim.github.io/YourPrompts/#download
[release]: https://github.com/NicolasYusim/YourPrompts/releases/tag/v1.0.0
[mac]: https://github.com/NicolasYusim/YourPrompts/releases/download/v1.0.0/YourPrompts-macOS-arm64.zip
[win]: https://github.com/NicolasYusim/YourPrompts/releases/download/v1.0.0/YourPrompts-Windows-x64.zip
[linux]: https://github.com/NicolasYusim/YourPrompts/releases/download/v1.0.0/YourPrompts-Linux-arm64.7z
[walk]: https://nicolasyusim.github.io/YourPrompts/media.html#walkthrough
[media]: https://nicolasyusim.github.io/YourPrompts/media.html
[kit]: https://nicolasyusim.github.io/YourPrompts/media/press.zip
[issues]: https://github.com/NicolasYusim/YourPrompts/issues
[workbench]: https://nicolasyusim.github.io/AI-Workbench/
