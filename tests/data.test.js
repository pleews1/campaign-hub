'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { CHANNELS } = require('../app/segments.js');
const { OUTPUT, loadData } = require('../scripts/build-data.js');

const data = loadData();

test('app/campaign-hub-data.js matches the JSON files (run npm run build:data if not)', () => {
	const sandbox = { window: {} };
	vm.runInNewContext(fs.readFileSync(OUTPUT, 'utf8'), sandbox);
	assert.deepEqual(JSON.parse(JSON.stringify(sandbox.window.CAMPAIGN_HUB_DATA)), data);
});

test('every ID is unique', () => {
	for (const kind of ['contacts', 'consent', 'segments', 'campaigns', 'journeys']) {
		const ids = data[kind].map((item) => item.id);
		assert.equal(new Set(ids).size, ids.length, `${kind} has duplicate IDs`);
	}
});

test('every campaign uses a segment, purpose and channels that exist', () => {
	const segments = new Set(data.segments.map((s) => s.id));
	const purposes = new Set(data.purposes.map((p) => p.id));
	for (const campaign of data.campaigns) {
		assert.ok(segments.has(campaign.segmentId), `${campaign.id}: unknown segment`);
		assert.ok(purposes.has(campaign.purpose), `${campaign.id}: unknown purpose`);
		for (const channel of campaign.channels) assert.ok(CHANNELS.includes(channel), `${campaign.id}: unknown channel`);
	}
});

test('every SMS message fits in one 160-character text', () => {
	for (const campaign of data.campaigns.filter((c) => c.channels.includes('sms'))) {
		assert.ok(campaign.message.sms.length <= 160, `${campaign.id} SMS is ${campaign.message.sms.length} characters`);
	}
});
