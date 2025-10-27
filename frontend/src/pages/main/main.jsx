import { useEffect, useMemo, useState } from 'react';
import { Pagination, PostCard } from './components';

import { Search } from './components';
import styled from 'styled-components';
import { request } from '../../utils/request';

const MainContainer = ({ className }) => {
    const [posts, setPosts] = useState([]);
    const [page, setPage] = useState(1);
    const [lastPage, setLastPage] = useState(1);
    const [searchPhrase, setSearchPharse] = useState('');
    const [shouldSearch, setShouldSearch] = useState(false);

    useEffect(() => {
        console.log(
            'Поиск:',
            searchPhrase,
            'Страница:',
            page,
            'shouldSearch:',
            shouldSearch,
        );
        request(`/posts?search=${searchPhrase}&page=${page}`)
            .then(({ data: { posts, lastPage } }) => {
                console.log('Найденные посты:', posts);
                setPosts(posts);
                setLastPage(lastPage);
            })
            .catch((error) => {
                console.error('Ошибка поиска:', error);
                setPosts([]);
            });
    }, [page, shouldSearch, searchPhrase]);

    const onSearch = ({ target }) => {
        console.log(target.value);
        setSearchPharse(target.value);
        setPage(1); // Сбрасываем страницу при поиске
    };

    const onSearchClick = () => {
        setPage(1); // Сбрасываем страницу при поиске
        setShouldSearch((prev) => !prev); // Немедленно запускаем поиск
    };
    return (
        <div className={className}>
            <div className="posts-and-search">
                <Search
                    searchPhrase={searchPhrase}
                    onChange={onSearch}
                    onSearchClick={onSearchClick}
                />
                {posts.length > 0 ? (
                    <div className="post-list">
                        {posts.map(
                            ({
                                id,
                                title,
                                imageUrl,
                                publishedAt,
                                comments,
                            }) => (
                                <PostCard
                                    key={id}
                                    id={id}
                                    title={title}
                                    imageUrl={imageUrl}
                                    publishedAt={publishedAt}
                                    commentsCount={comments.length}
                                />
                            ),
                        )}
                    </div>
                ) : (
                    <div className="no-posts-found">Статьи не найдены</div>
                )}
            </div>

            {lastPage > 1 && posts.length > 0 && (
                <Pagination setPage={setPage} lastPage={lastPage} page={page} />
            )}
        </div>
    );
};

export const Main = styled(MainContainer)`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    & .post-list {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        padding: 20px 20px 90px;

        @media (max-width: 768px) {
            padding: 10px 10px 80px; /* Уменьшаем отступы на мобильных */
        }
    }

    & .no-posts-found {
        text-align: center;
        margin-top: 40px;
        font-size: 1.2rem; /* Используем rem */
    }
`;
