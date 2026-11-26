import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const events = sqliteTable('events', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  founded: integer('founded'),
  origin: text('origin'),
  sourceUrl: text('source_url'),
});

export const results = sqliteTable('results', {
  id: text('id').primaryKey(),
  eventId: text('event_id').notNull().references(() => events.id),
  year: integer('year').notNull(),
  category: text('category').notNull(),
  winner: text('winner').notNull(),
  runnerUp: text('runner_up').notNull(),
  place: text('place').notNull(),
  sourceUrl: text('source_url').notNull(),
});

export const media = sqliteTable('media', {
  id: text('id').primaryKey(),
  eventId: text('event_id').notNull().references(() => events.id),
  year: integer('year').notNull(),
  title: text('title').notNull(),
  round: text('round').notNull(),
  url: text('url'),
  status: text('status', { enum: ['pending', 'linked'] }).notNull(),
});

export const contributions = sqliteTable('contributions', {
  id: text('id').primaryKey(),
  eventId: text('event_id').notNull(),
  year: integer('year').notNull(),
  category: text('category').notNull(),
  winner: text('winner').notNull(),
  runnerUp: text('runner_up').notNull(),
  sourceUrl: text('source_url').notNull(),
  videoUrl: text('video_url'),
  status: text('status', { enum: ['pending', 'approved', 'rejected'] }).notNull(),
  createdAt: text('created_at').notNull(),
});
