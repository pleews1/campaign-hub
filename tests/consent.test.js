'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { consentStatus, contactPointFor } = require('../app/segments.js');

const contact = { id: 'C1', email: 'Sam.Lee@example.com', mobile: '0491 570 006' };

const consent = [
	{ contactPoint: 'sam.lee@example.com', channel: 'email', purpose: 'commercial', status: 'optedIn' },
	{ contactPoint: '0491570006', channel: 'sms', purpose: 'commercial', status: 'optedOut' },
	{ contactPoint: 'sam.lee@example.com', channel: 'email', purpose: 'transactional', status: 'optedOut' },
];

test('consentStatus reports opted in and opted out', () => {
	assert.equal(consentStatus(consent, contact, 'email', 'commercial'), 'optedIn');
	assert.equal(consentStatus(consent, contact, 'sms', 'commercial'), 'optedOut');
});

test('consentStatus reports no record when the contact point has no consent record', () => {
	assert.equal(consentStatus([], contact, 'email', 'commercial'), 'noRecord');
});

test('consentStatus reports no contact point when the contact has no mobile number', () => {
	assert.equal(consentStatus(consent, { ...contact, mobile: null }, 'sms', 'commercial'), 'noContactPoint');
});

test('consent is kept separately for each purpose', () => {
	assert.equal(consentStatus(consent, contact, 'email', 'transactional'), 'optedOut');
	assert.equal(consentStatus(consent, contact, 'email', 'commercial'), 'optedIn');
});

test('email addresses match whatever their case', () => {
	assert.equal(contactPointFor(contact, 'email'), 'sam.lee@example.com');
});

test('mobile numbers match with or without spaces', () => {
	assert.equal(contactPointFor(contact, 'sms'), '0491570006');
});

test('contactPointFor throws a clear error for an unknown channel', () => {
	assert.throws(() => contactPointFor(contact, 'fax'), /Unknown channel "fax"/);
});
