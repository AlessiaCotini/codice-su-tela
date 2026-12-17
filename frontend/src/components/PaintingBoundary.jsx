import { Component } from 'react'

// se un quadro non si carica, sparisce solo lui e non tutta la mostra
export default class PaintingBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}