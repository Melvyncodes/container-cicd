# Freight Check
Inspect a container delivery as a four-stage dispatch record. [Try the simulator](https://melvyncodes.github.io/container-cicd/) or [inspect the actual workflow runs](https://github.com/Melvyncodes/container-cicd/actions/workflows/deliver.yml).

## Use it
Choose a healthy push, broken test, or missing site file. A failed check holds the delivery and skips later stages. The browser model uses memory only. It never reads CI status.

## Real pipeline
GitHub Actions tests the model, builds a BusyBox image serving the site as an unprivileged user, starts it, then compares the returned HTML, CSS and modules byte for byte with the checkout. On successful main pushes the runner exports that exact image into a commit-named workflow artifact retained for one day. Pull requests run through the smoke check. The shipped archive is a continuous-delivery output. Deployment to a server is a separate operator step.
Download the artifact from a successful run, unzip it, run `docker load -i freight.tar.gz`, then use the freight tag printed by Docker in `docker run --rm -p 127.0.0.1:8080:8080 IMAGE_TAG`.

## Local checks
Run `node --test gates.test.mjs` with Node 20+. For the browser run `python -m http.server 8000 --bind 127.0.0.1` and open http://localhost:8000. With Docker installed run `docker build -t freight:local .` and `docker run --rm -p 127.0.0.1:8080:8080 freight:local`. Open http://localhost:8080.

## Design references
The stop-on-failure sequence follows [Docker's test-before-push example](https://docs.docker.com/build/ci/github-actions/test-before-push/). The final collection receipt follows the named output in [upload-artifact](https://github.com/actions/upload-artifact). The original orange dispatch board uses one row per gate and prints the outcome beside each stage.
