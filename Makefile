install:
	npm ci

build:
	rm -rf dist
	npm run build

start:
	npx start-server -s ./dist

develop:
	make start & npm run dev

lint:
	npm run lint

format:
	npm run format

.PHONY: install build start develop lint format
