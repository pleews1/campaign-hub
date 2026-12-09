// Campaign Hub page code: reads the sample data and draws the page.
// The logic it relies on (segments, consent and audiences) lives in segments.js.
(function () {
	'use strict';

	const hub = window.CampaignHub;
	const data = window.CAMPAIGN_HUB_DATA;
	const MARKETING_PURPOSE = 'commercial';

	const state = { segmentId: null, campaignId: null };

	function el(tag, options = {}, children = []) {
		const node = document.createElement(tag);
		if (options.className) node.className = options.className;
		if (options.text !== undefined) node.textContent = options.text;
		for (const [name, value] of Object.entries(options.attrs || {})) node.setAttribute(name, value);
		for (const child of children) node.append(child);
		return node;
	}

	function showStatus(message) {
		document.getElementById('status').textContent = message;
	}

	function fullName(contact) {
		return `${contact.firstName} ${contact.lastName}`;
	}

	function consentBadge(status) {
		return el('span', { className: `badge badge-${status}`, text: hub.CONSENT_LABELS[status] });
	}

	function titleCase(word) {
		return word.charAt(0).toUpperCase() + word.slice(1);
	}

	// ---------- Segments ----------

	function renderSegmentPicker() {
		const select = document.getElementById('segment-select');
		for (const segment of data.segments) {
			select.append(el('option', { text: segment.name, attrs: { value: segment.id } }));
		}
		select.addEventListener('change', () => {
			state.segmentId = select.value;
			renderSegment();
		});
		state.segmentId = data.segments[0].id;
	}

	function renderSegment() {
		const segment = hub.findById(data.segments, state.segmentId, 'segment');
		const members = hub.buildSegment(data.contacts, segment);

		document.getElementById('segment-description').textContent = segment.description;

		const rules = document.getElementById('segment-rules');
		rules.replaceChildren(
			...(segment.rules.length
				? segment.rules.map((rule) => el('li', { text: hub.describeRule(rule) }))
				: [el('li', { text: 'No rules: everyone is included' })]),
		);

		document.getElementById('segment-count').textContent = `${members.length} ${members.length === 1 ? 'person' : 'people'} in this segment`;

		const rows = members.map((contact) =>
			el('tr', {}, [
				el('th', { text: fullName(contact), attrs: { scope: 'row' } }),
				el('td', { text: contact.state }),
				el('td', { text: titleCase(contact.loyaltyTier) }),
				el('td', { text: hub.formatDate(contact.lastEngagedOn) }),
				el('td', {}, [consentBadge(hub.consentStatus(data.consent, contact, 'email', MARKETING_PURPOSE))]),
				el('td', {}, [consentBadge(hub.consentStatus(data.consent, contact, 'sms', MARKETING_PURPOSE))]),
			]),
		);
		document.getElementById('member-rows').replaceChildren(...rows);
	}

	// ---------- Campaigns ----------

	function channelList(campaign) {
		return campaign.channels.map((channel) => hub.CHANNEL_LABELS[channel]).join(' and ');
	}

	function renderCampaignList() {
		const items = data.campaigns.map((campaign) => {
			const segment = hub.findById(data.segments, campaign.segmentId, 'segment');
			const button = el(
				'button',
				{ className: 'campaign-card', attrs: { type: 'button', 'aria-pressed': 'false', 'data-campaign-id': campaign.id } },
				[
					el('span', { className: 'campaign-name', text: campaign.name }),
					el('span', { className: `status-pill status-${campaign.status}`, text: titleCase(campaign.status) }),
					el('span', { className: 'campaign-meta', text: `${channelList(campaign)} · ${segment.name} · Starts ${hub.formatDate(campaign.startDate)}` }),
				],
			);
			button.addEventListener('click', () => {
				state.campaignId = campaign.id;
				renderCampaignList();
				renderPreview();
				document.getElementById('preview-heading').focus();
			});
			return el('li', {}, [button]);
		});
		document.getElementById('campaign-list').replaceChildren(...items);
		for (const button of document.querySelectorAll('.campaign-card')) {
			button.setAttribute('aria-pressed', String(button.dataset.campaignId === state.campaignId));
		}
	}

	function audienceCard(result) {
		const count = result.recipients.length;
		const label = hub.CHANNEL_LABELS[result.channel];
		const names = el(
			'ul',
			{ className: 'name-list' },
			result.recipients.map((contact) => el('li', { text: fullName(contact) })),
		);
		const notes = [];
		if (result.noContactPoint) {
			notes.push(el('li', { text: `${result.noContactPoint} with no ${result.channel === 'email' ? 'email address' : 'mobile number'}` }));
		}
		return el('div', { className: 'audience-card', attrs: { 'data-testid': `audience-${result.channel}` } }, [
			el('h5', { text: label }),
			el('p', { className: 'audience-count' }, [
				el('strong', { text: String(count) }),
				` ${count === 1 ? 'person' : 'people'} will get it`,
			]),
			el('ul', { className: 'audience-notes' }, notes),
			el('details', {}, [el('summary', { text: `Who'll get the ${label === 'SMS' ? 'SMS' : 'email'}` }), names]),
		]);
	}

	function messagePreview(campaign) {
		const parts = [];
		const firstName = 'Alex';
		if (campaign.channels.includes('email')) {
			parts.push(
				el('div', { className: 'email-preview' }, [
					el('h5', { text: 'Email' }),
					el('p', { className: 'email-subject' }, [el('strong', { text: 'Subject: ' }), campaign.message.subject]),
					el('p', { text: campaign.message.body.replace('{firstName}', firstName) }),
				]),
			);
		}
		if (campaign.channels.includes('sms')) {
			const text = campaign.message.sms;
			parts.push(
				el('div', { className: 'sms-preview' }, [
					el('h5', { text: 'SMS' }),
					el('p', { className: 'sms-bubble', text }),
					el('p', { className: 'sms-length', text: `${text.length} of 160 characters` }),
				]),
			);
		}
		return el('div', { className: 'message-preview' }, parts);
	}

	function renderPreview() {
		const body = document.getElementById('preview-body');
		if (!state.campaignId) {
			body.replaceChildren(el('p', { className: 'hint', text: 'Choose a campaign above to preview it.' }));
			return;
		}
		const campaign = hub.findById(data.campaigns, state.campaignId, 'campaign');
		const purpose = hub.findById(data.purposes, campaign.purpose, 'purpose');
		const audience = hub.campaignAudience(campaign, data);

		body.replaceChildren(
			el('h3', { text: campaign.name }),
			el('dl', { className: 'facts' }, [
				el('dt', { text: 'Status' }),
				el('dd', { text: titleCase(campaign.status) }),
				el('dt', { text: 'Segment' }),
				el('dd', { text: `${audience.segment.name} (${audience.members.length} people)` }),
				el('dt', { text: 'Purpose' }),
				el('dd', { text: purpose.name }),
				el('dt', { text: 'Starts' }),
				el('dd', { text: hub.formatDate(campaign.startDate) }),
			]),
			el('h4', { className: 'subheading', text: 'Audience' }),
			el('div', { className: 'audience-grid' }, audience.channels.map(audienceCard)),
			el('h4', { className: 'subheading', text: 'Message preview' }),
			messagePreview(campaign),
		);
	}

	// ---------- Journeys ----------

	function describeStep(step) {
		if (step.type === 'wait') return `Wait ${step.days} days`;
		return `${hub.CHANNEL_LABELS[step.type]}: ${step.name}`;
	}

	function renderJourneys() {
		const items = data.journeys.map((journey) => {
			const segment = hub.findById(data.segments, journey.segmentId, 'segment');
			return el('li', { className: 'journey' }, [
				el('p', { className: 'journey-name' }, [el('strong', { text: journey.name }), ` · ${titleCase(journey.status)} · ${segment.name}`]),
				el('ol', { className: 'journey-steps' }, journey.steps.map((step) => el('li', { text: describeStep(step) }))),
			]);
		});
		document.getElementById('journey-list').replaceChildren(...items);
	}

	// ---------- Start ----------

	function start() {
		if (!data || !hub) {
			showStatus("Campaign Hub couldn't load its sample data. Check that campaign-hub-data.js is in the app folder. If it's missing, run npm run build:data.");
			return;
		}
		document.getElementById('as-of').textContent = hub.formatDate(data.meta.asOf);
		document.getElementById('as-of').setAttribute('datetime', data.meta.asOf);
		document.getElementById('preview-heading').setAttribute('tabindex', '-1');
		try {
			renderSegmentPicker();
			renderSegment();
			renderCampaignList();
			renderPreview();
			renderJourneys();
		} catch (error) {
			showStatus(`Something went wrong: ${error.message}`);
		}
	}

	start();
})();
