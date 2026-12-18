# Orange UI releases

GitHub stays private. A public npm release exposes the compiled JavaScript, declarations, styles, package metadata, README and icon license. The library is marked UNLICENSED until the owner chooses a distribution license.

## Checks

CI runs on pull requests and pushes to main. It builds with the frozen lockfile, type-checks the demo, runs browser and bundle tests, installs the tarball outside the checkout and uploads the package and showcase. For a dry run, dispatch Release on main and leave Publish unchecked. Only the publish job has OIDC permission.

## First public version

Sign in to the npm account with publish rights under @ryokr. Download the npm-package artifact from a successful Release dry run and extract it. Run the following in the extracted folder with a current npm CLI. Confirm the file list before publishing.

    npm login
    npm publish ./ryokr-ui-0.3.0.tgz --access public --ignore-scripts --dry-run
    npm publish ./ryokr-ui-0.3.0.tgz --access public --ignore-scripts
    npm view @ryokr/ui@0.3.0 version

## Subsequent versions

Before the next version, connect the package to the GitHub workflow using the npm account that owns it.

    npm trust github @ryokr/ui --repo ryokr/Orange-UI --file release.yml --allow-publish
    npm trust list @ryokr/ui

Complete the first trusted release within 48 hours of configuring trust. See https://docs.npmjs.com/trusted-publishers/. No GitHub npm token is needed. Private repositories do not generate automatic npm provenance.

From clean, updated main, for a patch release run the following. Use minor or major for larger changes.

    npm version patch --no-git-tag-version
    git add package.json
    git commit -m "Work: Bump Orange UI patch version"
    git push origin main

After CI passes, tag that commit in PowerShell.

    $tag = 'v' + (Get-Content package.json -Raw | ConvertFrom-Json).version
    git tag $tag
    git push origin $tag

Alternatively run Release on main with Publish checked. Use just one publishing trigger per version. Only stable versions are supported. Published versions are immutable. Verify with npm view @ryokr/ui version and install with pnpm add @ryokr/ui.
