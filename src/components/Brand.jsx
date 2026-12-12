import { profile } from '../data/portfolio'

export default function Brand() {
  return (
    <a className="brand" href="#home" aria-label={`${profile.shortName} home`}>
      <img className="brand-avatar" src="/profile.jpg" alt="" width="35" height="35" />
      <span className="brand-name">{profile.shortName}</span>
    </a>
  )
}
