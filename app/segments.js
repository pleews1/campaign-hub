// Campaign Hub logic: segments, consent and campaign audiences.
// No page code lives here, so the same file runs in the browser (as window.CampaignHub)
// and in Node for the unit tests (with require).
(function (root, factory) {
	'use strict';
	const api = factory();
	if (typeof module === 'object' && module.exports) {
		module.exports = api;
	} else {
		root.CampaignHub = api;
	}
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
	'use strict';

	const CHANNELS = ['email', 'sms'];

	const CHANNEL_LABELS = { email: 'Email', sms: 'SMS' };

	const CONSENT_LABELS = {
		optedIn: 'Opted in',
		optedOut: 'Opted out',
		noRecord: 'No record',
		noContactPoint: 'No contact point',
	};

	const FIELD_LABELS = { state: 'State', loyaltyTier: 'Loyalty tier', interests: 'Interests' };

	const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

	function assertChannel(channel) {
		if (!CHANNELS.includes(channel)) {
			throw new Error(`Unknown channel "${channel}". Use one of: ${CHANNELS.join(', ')}.`);
		}
	}

	function matchesRule(contact, rule) {
		const value = contact[rule.field];
		switch (rule.operator) {
			case 'equals':
				return value === rule.value;
			case 'in':
				return rule.values.includes(value);
			case 'includes':
				return Array.isArray(value) && value.includes(rule.value);
			default:
				throw new Error(`Unknown rule operator "${rule.operator}" for the field "${rule.field}".`);
		}
	}

	/** The contacts that match every rule in the segment. A segment with no rules keeps everyone. */
	function buildSegment(contacts, segment) {
		if (!segment) throw new Error('No segment given.');
		return contacts.filter((contact) => segment.rules.every((rule) => matchesRule(contact, rule)));
	}

	function listInWords(values) {
		if (values.length < 2) return values.join('');
		return `${values.slice(0, -1).join(', ')} or ${values.at(-1)}`;
	}

	/** A rule in plain English, for example "State is NSW or ACT". */
	function describeRule(rule) {
		const field = FIELD_LABELS[rule.field] || rule.field;
		switch (rule.operator) {
			case 'equals':
				return `${field} is ${rule.value}`;
			case 'in':
				return `${field} is ${listInWords(rule.values)}`;
			case 'includes':
				return `${field} include ${rule.value}`;
			default:
				throw new Error(`Unknown rule operator "${rule.operator}" for the field "${rule.field}".`);
		}
	}

	/** Email addresses match whatever their case. Mobile numbers match with or without spaces. */
	function normaliseContactPoint(channel, value) {
		if (!value) return null;
		return channel === 'email' ? value.trim().toLowerCase() : value.replace(/[^\d+]/g, '');
	}

	/** The email address or mobile number to use for a channel, or null if the contact has none. */
	function contactPointFor(contact, channel) {
		assertChannel(channel);
		return normaliseContactPoint(channel, channel === 'email' ? contact.email : contact.mobile);
	}

	function findConsent(consentRecords, contactPoint, channel, purposeId) {
		return (
			consentRecords.find(
				(record) =>
					record.channel === channel &&
					record.purpose === purposeId &&
					normaliseContactPoint(channel, record.contactPoint) === contactPoint,
			) || null
		);
	}

	/**
	 * Consent is stored per contact point (an email address or mobile number), per channel and per purpose.
	 * Returns 'optedIn', 'optedOut', 'noRecord' or 'noContactPoint'.
	 */
	function consentStatus(consentRecords, contact, channel, purposeId) {
		const contactPoint = contactPointFor(contact, channel);
		if (!contactPoint) return 'noContactPoint';
		const record = findConsent(consentRecords, contactPoint, channel, purposeId);
		return record ? record.status : 'noRecord';
	}

	function findById(items, id, kind) {
		const item = items.find((candidate) => candidate.id === id);
		if (!item) throw new Error(`No ${kind} with the ID "${id}".`);
		return item;
	}

	/** Who a campaign reaches on each channel: every segment member with a contact point for that channel. */
	function campaignAudience(campaign, data) {
		const segment = findById(data.segments, campaign.segmentId, 'segment');
		const members = buildSegment(data.contacts, segment);
		const channels = campaign.channels.map((channel) => {
			assertChannel(channel);
			const recipients = members.filter((contact) => contactPointFor(contact, channel));
			return { channel, recipients, noContactPoint: members.length - recipients.length };
		});
		return { segment, members, channels };
	}

	/** "2026-11-30" becomes "30 Nov 2026". Works the same in every browser and time zone. */
	function formatDate(isoDate) {
		if (!isoDate) return 'Never';
		const [year, month, day] = isoDate.split('-').map(Number);
		return `${day} ${MONTHS[month - 1]} ${year}`;
	}

	return {
		CHANNELS,
		CHANNEL_LABELS,
		CONSENT_LABELS,
		buildSegment,
		campaignAudience,
		consentStatus,
		contactPointFor,
		describeRule,
		findById,
		formatDate,
		matchesRule,
	};
});
