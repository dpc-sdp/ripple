import RplNavCard from './RplNavCard.vue'

describe('RplNavCard', () => {
  it('constrains highlighted titles without changing their inline display', () => {
    cy.viewport(1200, 800)
    cy.mount(RplNavCard, {
      props: {
        highlight: true,
        title: 'A long navigation card title that wraps across multiple lines',
        url: '#'
      }
    })

    cy.get('.rpl-card').then(($card) => {
      $card[0].style.setProperty('--rpl-content-max-width', '320px')
    })
    cy.get('.rpl-card__title').should('have.css', 'max-width', '320px')
    cy.get('.rpl-card__title').should('have.css', 'width', '320px')
    cy.get('[data-cy="title"]')
      .should('have.css', 'display', 'inline')
      .then(($title) => {
        expect($title[0].getClientRects().length).to.be.greaterThan(1)
      })
  })
})
