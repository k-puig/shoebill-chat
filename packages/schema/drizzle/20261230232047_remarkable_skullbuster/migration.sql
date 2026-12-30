CREATE TYPE "channel_type" AS ENUM('voice', 'text');--> statement-breakpoint
CREATE TABLE "guild" (
	"id" bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "guild_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"name" varchar(255) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user_profile" (
	"id" uuid PRIMARY KEY DEFAULT uuidv7(),
	"username" varchar(50) NOT NULL UNIQUE,
	"description" varchar(500),
	"pronouns" varchar(50)
);
--> statement-breakpoint
CREATE TABLE "user_cred" (
	"user_id" uuid NOT NULL UNIQUE,
	"password_hash" varchar(255) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user_refresh" (
	"user_id" uuid NOT NULL,
	"rtoken" varchar(255) NOT NULL UNIQUE,
	"expires" timestamp with time zone NOT NULL
);
--> statement-breakpoint
CREATE TABLE "message_reaction" (
	"emoji" varchar(64) NOT NULL,
	"message_id" bigint NOT NULL,
	"user_profile_id" uuid NOT NULL
);
--> statement-breakpoint
CREATE TABLE "message" (
	"id" bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "message_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"contents" varchar(8000) NOT NULL,
	"reply_id" bigint,
	"channel_id" bigint NOT NULL,
	"user_profile_id" uuid NOT NULL
);
--> statement-breakpoint
CREATE TABLE "channel" (
	"id" bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "channel_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"name" varchar(255) NOT NULL,
	"description" varchar(255),
	"type" "channel_type" DEFAULT 'text'::"channel_type" NOT NULL,
	"guild_id" bigint NOT NULL
);
--> statement-breakpoint
ALTER TABLE "user_cred" ADD CONSTRAINT "user_cred_user_id_user_profile_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user_profile"("id");--> statement-breakpoint
ALTER TABLE "user_refresh" ADD CONSTRAINT "user_refresh_user_id_user_profile_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user_profile"("id");--> statement-breakpoint
ALTER TABLE "message_reaction" ADD CONSTRAINT "message_reaction_message_id_message_id_fkey" FOREIGN KEY ("message_id") REFERENCES "message"("id");--> statement-breakpoint
ALTER TABLE "message_reaction" ADD CONSTRAINT "message_reaction_user_profile_id_user_profile_id_fkey" FOREIGN KEY ("user_profile_id") REFERENCES "user_profile"("id");--> statement-breakpoint
ALTER TABLE "message" ADD CONSTRAINT "message_reply_id_message_id_fkey" FOREIGN KEY ("reply_id") REFERENCES "message"("id");--> statement-breakpoint
ALTER TABLE "message" ADD CONSTRAINT "message_channel_id_channel_id_fkey" FOREIGN KEY ("channel_id") REFERENCES "channel"("id");--> statement-breakpoint
ALTER TABLE "message" ADD CONSTRAINT "message_user_profile_id_user_profile_id_fkey" FOREIGN KEY ("user_profile_id") REFERENCES "user_profile"("id");--> statement-breakpoint
ALTER TABLE "channel" ADD CONSTRAINT "channel_guild_id_guild_id_fkey" FOREIGN KEY ("guild_id") REFERENCES "guild"("id");