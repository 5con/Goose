/**
 * GooseSecurity – Q&A page
 * OOP: QaItem model + QaAccordionBuilder renders a list of Q&A objects as Bootstrap accordions.
 */
(function () {
  'use strict';

  const ACCORDION_ID = 'qa-accordion';

  /**
   * Represents a single question-and-answer pair.
   */
  class QaItem {
    constructor({ question, answer }) {
      this.question = question;
      this.answer = answer;
    }
  }

  /**
   * Builds and renders Bootstrap 5 accordion items from an array of QaItem instances.
   * Single responsibility: render accordion only. Uses data attributes for Bootstrap collapse.
   */
  class QaAccordionBuilder {
    /**
     * @param {QaItem[]} items - Array of Q&A objects to display
     * @param {HTMLElement|string} container - DOM element or selector for the accordion wrapper
     */
    constructor(items, container) {
      this.items = Array.isArray(items) ? items : [];
      this.container =
        typeof container === 'string' ? document.querySelector(container) : container;
    }

    /**
     * Renders the full accordion into the container. Replaces existing content.
     */
    render() {
      if (!this.container) return;

      const accordion = document.createElement('div');
      accordion.className = 'accordion';
      accordion.id = ACCORDION_ID;

      this.items.forEach((item, index) => {
        accordion.appendChild(this.buildAccordionItem(item, index));
      });

      this.container.innerHTML = '';
      this.container.appendChild(accordion);
    }

    /**
     * Creates a single accordion item (one Q&A) with unique IDs for accessibility and collapse.
     * @param {QaItem} item
     * @param {number} index
     * @returns {HTMLElement}
     */
    buildAccordionItem(item, index) {
      const collapseId = `qa-collapse-${index}`;
      const isFirst = index === 0;

      const wrapper = document.createElement('div');
      wrapper.className = 'accordion-item';

      wrapper.innerHTML = `
        <h2 class="accordion-header">
          <button
            class="accordion-button ${isFirst ? '' : 'collapsed'}"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#${collapseId}"
            aria-expanded="${isFirst}"
            aria-controls="${collapseId}"
          >
            ${this.escape(item.question)}
          </button>
        </h2>
        <div
          id="${collapseId}"
          class="accordion-collapse collapse ${isFirst ? 'show' : ''}"
          data-bs-parent="#${ACCORDION_ID}"
        >
          <div class="accordion-body">
            ${this.escape(item.answer)}
          </div>
        </div>
      `;

      return wrapper;
    }

    /** Escapes HTML to prevent XSS when injecting user/content data */
    escape(str) {
      const div = document.createElement('div');
      div.textContent = str;
      return div.innerHTML;
    }
  }

  /** Seed data: Q&A objects for the FAQ accordion */
  const QA_ITEMS = [
    new QaItem({
      question: 'What personal data does GooseSecurity collect?',
      answer:
        'We collect only what is necessary to provide our services: account information, usage data related to our products, and communications you send us. We do not sell your personal data.',
    }),
    new QaItem({
      question: 'How can I request a copy of my data or delete it?',
      answer:
        'Use the Contact page to submit a data access or deletion request. Choose the appropriate request type, complete the form, and you will receive a ticket number. We respond within the timeframe required by your jurisdiction.',
    }),
    new QaItem({
      question: 'How does GooseSecurity use AI and what are the policies?',
      answer:
        'We use AI to improve our services and internal operations. Our AI Usage Policy describes acceptable use, data handling, and safeguards. You can review it on the Home page under the policy cards.',
    }),
    new QaItem({
      question: 'What if I disagree with how my data was handled?',
      answer:
        'You may submit a dispute via our Dispute page. We will review your concern and respond in accordance with applicable data protection laws.',
    }),
    new QaItem({
      question: 'Where can I find information about local data laws?',
      answer:
        'Data protection laws vary by region (e.g., GDPR in the EU, CCPA in California). We recommend checking your local data protection authority or official government resources for your rights and our obligations in your jurisdiction.',
    }),
  ];

  function init() {
    const container = document.getElementById('qa-accordion-container');
    const builder = new QaAccordionBuilder(QA_ITEMS, container);
    builder.render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
