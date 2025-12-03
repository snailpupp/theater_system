import Footer from '../Footer/Footer';
import Header from '../Header/Header';
import './style.css';

export function ContentContainer({ children, className}) {
    return (
        <div className={'size-all-screen ' + (!!className ? className : "")}>
            <Header />
            <div className='height-all-content width-all-screen auto-scroll'>
                {children}
            </div>
            <Footer />
        </div>
    );
}