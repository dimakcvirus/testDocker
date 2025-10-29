import PropTypes from 'prop-types';
import styled from 'styled-components';
import { Icon, Input } from '../../../../components';

const SearchContainer = ({ className, searchPhrase, onChange, onSearchClick }) => {
    return (
        <div className={className}>
            <Input value={searchPhrase} placeholder='Поиск по заголовкам...' onChange={onChange} />
            <Icon 
                inactive={false} 
                id='fa-magnifying-glass' 
                size='21px' 
                onClick={onSearchClick}
                style={{ cursor: 'pointer' }}
            />
        </div>
    );
};
export const Search = styled(SearchContainer)`
    display: flex;
    position: relative;
    width: 100%;
    max-width: 340px;
    height: 40px;
    margin: 40px auto 20px;

    & > input {
        padding: 10px 35px 10px 10px;
    }
    & > div {
        position: absolute;
        right: 10px;
        top: 8px;
    }
`;

Search.propTypes = {
    searchPhrase: PropTypes.string.isRequired,
    onChange: PropTypes.func.isRequired,
    onSearchClick: PropTypes.func.isRequired,
}
