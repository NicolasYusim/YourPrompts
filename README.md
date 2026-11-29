# ![YourPrompts](assets/yourprompts-cover.png)

YourPrompts keeps the prompts you reuse in a searchable library on your computer. Fill in a template offline, then copy the finished text into your usual AI chat. The same template works with a local model.

[Download YourPrompts 1.0](#download)

## Try a template

If you write release notes for both customers and support staff, most of the prompt stays the same. Click **New Prompt** and save the wording below.

> Rewrite the notes below for {{audience}}. Keep the update under {{limit}} words.

Open the template. There’s a field for each name in double braces. With `customers` and `80` in those fields, the preview reads “Rewrite the notes below for customers. Keep the update under 80 words.”

Click **Copy Final Text** and paste the prompt above your notes in the chat. For the support version, change the audience and copy it again.

A field can appear more than once. In the “Bug buster” template below, entering `Python` once fills both highlighted spots in the preview.

[![The Bug buster template in YourPrompts. The Code field contains Python, and both uses are highlighted in the prompt preview.](assets/yourprompts-library.webp)](assets/yourprompts-library.webp)

## Finding a saved prompt

Keep a folder for each project and tag prompts that have a job in common, such as code review. You can drag folders and tags into the order you prefer. Use the search box to find an older prompt, or star a regular one so it’s always in your favourites.

## Download

- [Download for macOS (.dmg.zip)][mac]. Unzip the download and open `YourPrompts.dmg`.
- [Download for Windows (.exe.zip)][win]. Unzip the download and open `YourPrompts.exe`.
- For Linux, save [part 1][linux1] and [part 2][linux2] in the same folder. Open `YourPrompts.7z.001` with 7-Zip. It reads the second part automatically.

The interface is available in English, French and Russian. The first time you open the app, a built-in tour shows you around.

YourPrompts is built with Electron and React and is part of [AI Workbench][workbench].

If something goes wrong, please include your operating system and the steps that led to it in your [bug report][issues].

[Third-party software notices][notices]

[mac]: https://raw.githubusercontent.com/NicolasYusim/YourPrompts/refs/heads/main/macOS/YourPrompts.dmg.zip
[win]: https://raw.githubusercontent.com/NicolasYusim/YourPrompts/refs/heads/main/Windows/YourPrompts.exe.zip
[linux1]: https://raw.githubusercontent.com/NicolasYusim/YourPrompts/refs/heads/main/Linux/YourPrompts.7z.001
[linux2]: https://raw.githubusercontent.com/NicolasYusim/YourPrompts/refs/heads/main/Linux/YourPrompts.7z.002
[workbench]: https://github.com/NicolasYusim/AI-Workbench
[issues]: https://github.com/NicolasYusim/YourPrompts/issues
[notices]: https://github.com/NicolasYusim/YourPrompts/blob/main/THIRD_PARTY_LICENSES.txt
