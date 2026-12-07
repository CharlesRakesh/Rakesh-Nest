import { } from 'react'
import FooterNewsletter from './FooterNewsletter'
import FooterFeatured from './FooterFeatured'
import FooterMiddle from './FooterMiddle'
import FooterBottom from './FooterBottom'
import SectionComment from '../SectionComment/SectionComment'

const Footer = () => {

  return (
    <>
      <SectionComment start="Start Footer" end="End Footer">
        <footer className="main">
          <FooterNewsletter />
          <FooterFeatured />
          <FooterMiddle />
          <FooterBottom />
        </footer>
      </SectionComment>
    </>
  )
}

export default Footer