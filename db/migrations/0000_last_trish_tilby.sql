CREATE TYPE "public"."destination_status" AS ENUM('draft', 'published');--> statement-breakpoint
CREATE TYPE "public"."pillar" AS ENUM('health_wellness', 'education_experiential_learning', 'property_lifestyle', 'nature_eco_adventure', 'culture_heritage');--> statement-breakpoint
CREATE TABLE "destinations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slug" text NOT NULL,
	"name" text NOT NULL,
	"pillar" "pillar" NOT NULL,
	"summary" text NOT NULL,
	"body" text DEFAULT '' NOT NULL,
	"hero_image_url" text,
	"status" "destination_status" DEFAULT 'draft' NOT NULL,
	"is_anchor_focus" boolean DEFAULT false NOT NULL,
	"created_by_clerk_user_id" text NOT NULL,
	"updated_by_clerk_user_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "destinations_slug_unique" UNIQUE("slug")
);
