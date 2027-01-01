## project

- this is the Node.js + Express + MongoDB API for the Three.js story "Het mysterie van Dan Cooper"
- the frontend (Vue + Three.js) lives in its own repository
- explain what you change and why, in plain language, and prefer small steps
- only change files that the issue is about

## issues first

- never start coding without an issue number; if none is given, ask for it
- work on a branch for that issue, never directly on main
- every commit references the issue: `Refs #N` while working, `Fixes #N` when the issue is done

## git commit messages

- use conventional commit messages
- follow the format: <type>(<scope>): <subject>
- type: chore, feat, fix, docs, style, refactor, perf, test
- keep commit messages concise and descriptive

## reflection when closing an issue

- never write the reflection yourself
- ask the student these questions, one at a time: Geleerd, AI hielp, Bijgestuurd, Volgende keer
- put the student's own answers word for word in the body of the `Fixes #N` commit (only fix spelling)

## security guidelines

- never commit secrets or sensitive information to the repository
- keep secrets in environment variables; `.env` stays local, `.env.example` only holds names without values
- validate all user input on the server
