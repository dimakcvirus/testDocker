import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { Icon } from '../../..';

const LargeText = styled.div`
    font-size: 48px;
    font-weight: 600;
    line-height: 48px;
    @media (max-width: 768px) {
        font-size: 32px;
        line-height: 32px;
    }
`;

const SmallText = styled.div`
    font-size: 18px;
    font-weight: bold;
    @media (max-width: 768px) {
        font-size: 14px;
    }
`;

const LogoContainer = ({ className }) => (
    <Link className={className} to="/">
        <Icon id="fa-code" />
        <div>
            <LargeText>Блог</LargeText>
            <SmallText>веб-разработчика</SmallText>
        </div>
    </Link>
);

export const Logo = styled(LogoContainer)`
    display: flex;
    align-items: center;

    .fa-code {
        font-size: 70px;
        margin: 0 10px 0 0;
    }

    @media (max-width: 768px) {
        .fa-code {
            font-size: 50px;
        }
    }
`;
