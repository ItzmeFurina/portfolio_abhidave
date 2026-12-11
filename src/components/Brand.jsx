import { profile } from '../data/portfolio'

export default function Brand() {
  return (
    <a className="brand" href="#home" aria-label={`${profile.shortName} home`}>
      <span className="brand-mark">at<span>.</span></span>
      <span className="brand-name">{profile.shortName}</span>
    </a>
  )
}
