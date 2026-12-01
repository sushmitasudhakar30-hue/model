import { Component } from 'react';
export default class ErrorBoundary extends Component {
  state = { err: false };
  static getDerivedStateFromError() { return { err: true }; }
  render() { return this.state.err ? (<div className="min-h-screen grid place-items-center text-center text-cream bg-ink"><div><h1 className="text-5xl mb-4">Something went wrong</h1><button className="label text-gold" onClick={() => location.assign('/')}>Back to home</button></div></div>) : this.props.children; }
}
