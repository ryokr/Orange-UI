# Releasing @ryokr/orange-ui

The repository uses a fixed 4.0.x release line. The first release in this line was 4.0.0. Subsequent updates increment the last number only. This is a project numbering convention. Keep updates backwards compatible and document changes in [CHANGELOG.md](../CHANGELOG.md).

The first release under `@ryokr/orange-ui` was 4.0.3. Keep `@ryokr/ui` available for existing consumers. Configure the trusted publisher on the new package before the next automated release.

## Prepare and verify

1. Review the currently published versions with `npm view @ryokr/orange-ui versions --json`. If the local version is already published, run `pnpm version:next` once. It changes only package.json.
2. Run `pnpm check` and `pnpm pack`. Review the package inventory. Update the changelog, then commit and merge the reviewed changes into main.
3. Check CI and Pages. Run the **Release** workflow on main with **Publish** unchecked to verify a dry run. Neither ordinary pushes to main nor dry runs publish to npm.

## Publish only with authorization

Use exactly one trigger. Push a tag matching the manifest (v followed by the full version) from the tested main commit, or manually dispatch Release from main with Publish checked. Both paths are live. Do not retag an existing version.

Release verifies main ancestry, version sequence, archive name and contents and uses GitHub OIDC with the npm trusted publisher for ryokr/Orange-UI, release.yml. The public repository enables npm provenance. No registry token belongs in Git. The release compares SHA-512 integrity with registry metadata. A separate public install workflow retries a clean installation because availability can lag behind the registry listing.

On failure, inspect the workflow and registry before retrying. Never republish an existing version. Run Verify public install manually if propagation is delayed. See [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/).
