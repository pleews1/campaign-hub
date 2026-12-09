'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { buildSegment, matchesRule } = require('../app/segments.js');

const contacts = [
	{ id: 'C1', state: 'NSW', loyaltyTier: 'gold', interests: ['coffee'] },
	{ id: 'C2', state: 'VIC', loyaltyTier: 'gold', interests: ['car-wash'] },
	{ id: 'C3', state: 'ACT', loyaltyTier: 'none', interests: ['coffee', 'car-wash'] },
];

const ids = (list) => list.map((contact) => contact.id);

test('buildSegment keeps only contacts that match every rule', () => {
	const segment = {
		rules: [
			{ field: 'state', operator: 'in', values: ['NSW', 'ACT'] },
			{ field: 'interests', operator: 'includes', value: 'coffee' },
		],
	};
	assert.deepEqual(ids(buildSegment(contacts, segment)), ['C1', 'C3']);
});

test('buildSegment with no rules keeps everyone', () => {
	assert.deepEqual(ids(buildSegment(contacts, { rules: [] })), ['C1', 'C2', 'C3']);
});

test('matchesRule supports equals, in and includes', () => {
	const contact = contacts[0];
	assert.equal(matchesRule(contact, { field: 'loyaltyTier', operator: 'equals', value: 'gold' }), true);
	assert.equal(matchesRule(contact, { field: 'state', operator: 'in', values: ['VIC', 'TAS'] }), false);
	assert.equal(matchesRule(contact, { field: 'interests', operator: 'includes', value: 'coffee' }), true);
});

test('matchesRule throws a clear error for an unknown operator', () => {
	assert.throws(() => matchesRule(contacts[0], { field: 'state', operator: 'startsWith', value: 'N' }), /Unknown rule operator "startsWith"/);
});
