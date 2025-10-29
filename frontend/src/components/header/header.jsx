import styled from 'styled-components';
import { ControlPanel, Logo } from './components';

const Discription = styled.div`
    font-style: italic;
`;
const HeaderContainer = ({ className }) => (
    <header className={className}>
        <Logo />
        <Discription>
            Веб-технологии
            <br />
            Написанния кода
            <br /> Разбор ошибок
        </Discription>
        <ControlPanel />
    </header>
);

export const Header = styled(HeaderContainer)`
    display: flex;
    justify-content: space-between;
    align-items: center; /* Выравниваем элементы по центру */
    position: fixed;
    top: 0;
    max-width: 1000px;
    width: 100%;
    height: 120px;
    padding: 20px 40px;
    box-shadow: 0px -2px 17px #000;
    background-color: #fff;
    z-index: 10;

    @media (max-width: 768px) {
        padding: 15px 20px; /* Уменьшаем отступы */
        height: auto; /* Автоматическая высота */
        flex-direction: column; /* Элементы в колонку */
        gap: 10px; /* Пространство между элементами */
        position: static; /* Убираем фиксированное позиционирование */
    }
`;
