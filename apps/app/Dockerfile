FROM node:20

WORKDIR /app
COPY dist/apps/app /app/dist/apps/app
RUN rm -rf dist/apps/app/**/*.map
ENV NODE_OPTIONS --max-old-space-size=2048
ENV NODE_ENV production
CMD [ "node", "dist/apps/app/server/serve.mjs" ]
