import { Banner, LogoBanner } from './Banner.styles';
import ImgLogoBanner from '../../assets/img/Logo_HE.png';

const BannerHeader = () => {
    return (
        <Banner>
            <div>
                <h1>GuiaHExpress</h1>
                <p>Restrea, actualiza y controla</p>
            </div>
            <div>
                <LogoBanner src={ImgLogoBanner} alt="Logo_slogan" />
            </div>
        </Banner>
    );
};

export default BannerHeader;