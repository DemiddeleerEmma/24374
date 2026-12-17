CREATE TABLE "annonces" (
	"id" serial PRIMARY KEY,
	"title" text NOT NULL,
	"content" text NOT NULL,
	"price" integer NOT NULL,
	"date" timestamp DEFAULT now() NOT NULL
);
