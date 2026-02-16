/**
 * GooseSecurity – Contact page
 * OOP: Person model + ContactCardBuilder renders list of people into Bootstrap cards.
 */
(function () {
  'use strict';

  /** Represents a contact person */
  class Person {
    constructor({ name, title, bio, email, phone, poBox, department, extension }) {
      this.name = name;
      this.title = title;
      this.bio = bio;
      this.email = email || `${name.toLowerCase().replace(/\s+/g, '.')}@email.com`;
      this.phone = phone || '111-111-1111';
      this.poBox = poBox || 'P.O. Box 1234';
      this.department = department || 'Privacy & Compliance';
      this.extension = extension || 'x101';
    }
  }

  /** Builds Bootstrap contact cards from a list of Person instances */
  class ContactCardBuilder {
    constructor(people, container) {
      this.people = Array.isArray(people) ? people : [];
      this.container = typeof container === 'string' ? document.querySelector(container) : container;
    }

    /** Renders all people as cards into the container */
    render() {
      if (!this.container) return;
      const fragment = document.createDocumentFragment();
      this.people.forEach((person) => {
        const card = this.buildCard(person);
        fragment.appendChild(card);
      });
      this.container.innerHTML = '';
      this.container.appendChild(fragment);
    }

    /** Creates a single card element for a Person */
    buildCard(person) {
      const col = document.createElement('div');
      col.className = 'col-md-6 col-lg-4 mb-4';
      col.innerHTML = `
        <div class="card h-100 shadow-sm contact-card">
          <div class="card-body text-center">
            <div class="contact-avatar mb-3">
              <i class="bi bi-person-fill" aria-hidden="true"></i>
            </div>
            <h5 class="card-title">${this.escape(person.name)}</h5>
            <p class="card-subtitle text-muted small mb-2">${this.escape(person.title)}</p>
            <p class="card-text text-muted small">${this.escape(person.bio)}</p>
          </div>
        </div>
      `;
      const card = col.querySelector('.contact-card');
      card.addEventListener('click', () => this.onCardClick(person));
      return col;
    }

    /** Opens modal with person's full contact info */
    onCardClick(person) {
      const modalEl = document.getElementById('contactModal');
      const bodyEl = document.getElementById('contactModalBody');
      if (!modalEl || !bodyEl) return;

      document.getElementById('contactModalLabel').textContent = person.name;

      bodyEl.innerHTML = `
        <div class="text-center mb-3">
          <div class="contact-avatar d-inline-flex mb-2">
            <i class="bi bi-person-fill" aria-hidden="true"></i>
          </div>
          <p class="text-muted small mb-0">${this.escape(person.title)}</p>
        </div>
        <p class="text-muted small mb-3">${this.escape(person.bio)}</p>
        <ul class="list-unstyled mb-0">
          <li class="mb-2"><i class="bi bi-envelope me-2"></i><a href="mailto:${this.escape(person.email)}">${this.escape(person.email)}</a></li>
          <li class="mb-2"><i class="bi bi-telephone me-2"></i>${this.escape(person.phone)} (ext. ${this.escape(person.extension)})</li>
          <li class="mb-2"><i class="bi bi-building me-2"></i>${this.escape(person.department)}</li>
          <li class="mb-0"><i class="bi bi-mailbox me-2"></i>${this.escape(person.poBox)}</li>
        </ul>
      `;

      const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
      modal.show();
    }

    escape(str) {
      const div = document.createElement('div');
      div.textContent = str;
      return div.innerHTML;
    }
  }

  /** Seed data */
  const CONTACTS = [
    new Person({
      name: 'Sarah Chen',
      title: 'Chief Privacy Officer',
      bio: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      email: 'sarah.chen@email.com',
      phone: '555-101-2020',
      poBox: 'P.O. Box 1001',
      extension: 'x201',
    }),
    new Person({
      name: 'Marcus Webb',
      title: 'Data Governance Lead',
      bio: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor.',
      email: 'marcus.webb@email.com',
      phone: '555-202-3030',
      poBox: 'P.O. Box 1002',
      extension: 'x202',
    }),
    new Person({
      name: 'Elena Rivera',
      title: 'AI Compliance Specialist',
      bio: 'In reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.',
      email: 'elena.rivera@email.com',
      phone: '555-303-4040',
      poBox: 'P.O. Box 1003',
      extension: 'x203',
    }),
  ];

  function init() {
    const container = document.getElementById('contact-cards');
    const builder = new ContactCardBuilder(CONTACTS, container);
    builder.render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
