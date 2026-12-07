import { } from 'react';
import HeaderTop from './HeaderTop';
import HeaderMiddle from './HeaderMiddle';
import HeaderBottom from './HeaderBottom';
import HeaderMobile from './HeaderMobile';
import SectionComment from '../SectionComment/SectionComment';


const Header = () => {

    return (
        <>
            <SectionComment start="Start Header" end="End Header">
                <header className="header-area header-style-1 header-height-2">
                    <HeaderTop />
                    <HeaderMiddle />
                    <HeaderBottom />
                </header>
                <HeaderMobile />
            </SectionComment>
        </>
    )
}

export default Header
