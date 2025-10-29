import PropTypes from 'prop-types';
import styled from 'styled-components';
import { Icon } from '../../../../components';
import { Link } from 'react-router-dom';

const postsCardContainer = ({ className, id, title, imageUrl, publishedAt, commentsCount }) => {


    return (
        <div className={className}>
            <Link to={`/post/${id}`}>
                <img src={imageUrl} alt={title} />
                <div className='post-card-footer'>
                    <h4>{title}</h4>
                    <div className='post-card-info'>
                        <div className='published-at'>
                            <Icon
                                inactive={true}
                                id='fa-calendar-days'
                                margin='0 7px 0 0'
                            />
                            {publishedAt}
                        </div>
                        <div className='comments-count'>
                            <Icon
                                inactive={true}
                                id='fa-comment'
                                margin='0 7px 0 0'
                            />
                            {commentsCount}
                        </div>
                    </div>
                </div>
            </Link>
        </div>
    );
};

export const PostCard = styled(postsCardContainer)`
    display: flex;
    flex-direction: column;
    width: 100%;
    max-width: 280px;
    margin: 20px;
    border: 1px solid #000;

    @media (max-width: 768px) {
        max-width: 100%;
        margin: 10px 0;
    }

& img {
    display: block;
    width: 100%;
}
    & .post-card-footer {
        border-top: 1px solid #000;
        padding: 5px;
    }
    & h4 {
        margin:  0;
    }

    & .post-card-info {
        display: flex;
        justify-content: space-between;
        margin-top: 5px;
    }
    & .published-at {
        display: flex;
    }
& .comments-count {
    display: flex;
}


`;
PostCard.propTypes ={
    id:PropTypes.string.isRequired,
    title:PropTypes.string.isRequired,
    imageUrl:PropTypes.string.isRequired,
    publishedAt:PropTypes.string.isRequired,
    commentsCount:PropTypes.number.isRequired,
}
