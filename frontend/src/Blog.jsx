import { useLayoutEffect } from 'react';
import styled from 'styled-components';
import { Routes, Route, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Error, Header, Footer, Modal } from './components';
import { Authorization, Main, Post, Registration, Users } from './pages';
import { setUser } from './actions';
import { ERROR } from './constanst';

//import { sessions } from './bff/sessions';

const Page = styled.div`
    padding: 150px 20px 20px; /* Увеличиваем отступ сверху */

    @media (max-width: 768px) {
        padding-top: 220px; /* Еще больше отступ для мобильных, где хедер в колонку */
    }
`;
const H2 = styled.h2`
    text-align: center;
`;

const AppColumn = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    max-width: 1000px; /* Ограничиваем максимальную ширину */
    width: 100%; /* Занимаем всю доступную ширину */
    min-height: 100%;
    margin: 0 auto;
    position: relative;
    background-color: #fff;
`;

function Blog() {
    const dispatch = useDispatch();
    useLayoutEffect(() => {
        const currentUserDataJSON = sessionStorage.getItem('userData');

        if (!currentUserDataJSON) {
            return;
        }
        const currentUserData = JSON.parse(currentUserDataJSON);
        dispatch(
            setUser({
                ...currentUserData,
                roleId: Number(currentUserData.roleId),
            }),
        );
    }, [dispatch]);

    return (
        <AppColumn>
            <Header />
            <Page>
                <Routes>
                    <Route path="/" element={<Main />} />
                    <Route path="/login" element={<Authorization />} />
                    <Route path="/register" element={<Registration />} />
                    <Route path="/users" element={<Users />} />
                    <Route path="/post" element={<Post />} />
                    <Route path="/post/:id" element={<Post />} />
                    <Route path="/post/:id/edit" element={<Post />} />
                    <Route path="/post/:id/*" element={<div>Ошибка</div>} />
                    <Route
                        path="*"
                        element={<Error error={ERROR.PAGE_NOT_EXIST} />}
                    />
                </Routes>
            </Page>
            <Footer />
            <Modal />
        </AppColumn>
    );
}

export default Blog;
