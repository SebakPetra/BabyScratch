import { Component } from 'react';
import { SYMBOLS, TEXT } from '../../constants/text';
import { Eyebrow } from '../components/Eyebrow';
import './BabySizePage.css';

export class BabySizePage extends Component {
  render() {
    return (
      <section className="baby-size" aria-labelledby="baby-size-title">
        <Eyebrow text={TEXT.babySize.eyebrow} />
        <h1 id="baby-size-title">
          {TEXT.babySize.title}<br /><em>{TEXT.babySize.titleAccent}</em>
        </h1>
        <p className="baby-size-intro">{TEXT.babySize.introduction}</p>
        <div className="size-card">
          <span className="size-card-label">{TEXT.babySize.cardLabel}</span>
          <span className="size-illustration" role="img" aria-label={TEXT.babySize.illustrationAlt}>🥑</span>
          <h2>{TEXT.babySize.comparison}</h2>
        </div>
        <p className="baby-size-footer">
          <span aria-hidden="true">{SYMBOLS.heart}</span> {TEXT.babySize.footer} <span aria-hidden="true">{SYMBOLS.heart}</span>
        </p>
      </section>
    );
  }
}
