'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { campaignAudience } = require('../app/segments.js');

const data = {
	purposes: [{ id: 'commercial', name: 'Commercial', enforcementModel: 'nonRestrictive' }],
	contacts: [
		{ id: 'C1', state: 'NSW', email: 'c1@example.com', mobile: '0491 570 156' },
		{ id: 'C2', state: 'NSW', email: null, mobile: '0491 570 157' },
		{ id: 'C3', state: 'NSW', email: 'c3@example.com', mobile: null },
		{ id: 'C4', state: 'VIC', email: 'c4@example.com', mobile: '0491 570 158' },
	],
	consent: [{ contactPoint: 'c1@example.com', channel: 'email', purpose: 'commercial', status: 'optedIn' }],
	segments: [{ id: 'SEG-NSW', rules: [{ field: 'state', operator: 'equals', value: 'NSW' }] }],
};

const campaign = { id: 'CMP-T', segmentId: 'SEG-NSW', channels: ['email', 'sms'], purpose: 'commercial' };

test('campaignAudience counts segment members with a contact point on each channel', () => {
	const audience = campaignAudience(campaign, data);
	assert.equal(audience.members.length, 3);
	const [email, sms] = audience.channels;
	assert.deepEqual(email.recipients.map((c) => c.id), ['C1', 'C3']);
	assert.equal(email.noContactPoint, 1);
	assert.deepEqual(sms.recipients.map((c) => c.id), ['C1', 'C2']);
	assert.equal(sms.noContactPoint, 1);
});

test('campaignAudience throws a clear error when the segment is missing', () => {
	assert.throws(() => campaignAudience({ ...campaign, segmentId: 'SEG-NONE' }, data), /No segment with the ID "SEG-NONE"/);
});
