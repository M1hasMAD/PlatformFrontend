# Faang frontend

## Install packages

```bash
yarn install
```

## Generate graphql schema once

```bash
    yarn codegen
```

## Run watcher to regenerate graphql schema on every query change

```bash
    yarn codegen-watch
```

## Run dev server

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.


## Run storybook

```bash
yarn storybook
```

## Run lint

```bash
yarn lint
```

## Run tests

```bash
yarn test
```

## Build docker image locally

```bash
make build-development
```

## Run docker container locally on the default port

```bash
make start-development
```

## Stop and remove docker container locally

```bash
make stop-development
```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!
