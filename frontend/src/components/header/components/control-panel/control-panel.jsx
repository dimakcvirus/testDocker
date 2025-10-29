import styled from 'styled-components';
import { Icon, Button } from '../../..';
import { Link, useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { ROLE } from '../../../../constanst';
import {
    selectUseRole,
    selectUserLogin,
    selectUserSession,
} from '../../../../selectors';
import { logout } from '../../../../actions';
import { checkAccess } from '../../../../utils';

const RightAligned = styled.div`
    display: flex;
    justify-content: flex-end;
    align-items: center;
`;
const UserName = styled.div`
    font-size: 18px;
    font-weight: bold;
`;

const ControlPanelContainer = ({ className }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const roleId = useSelector(selectUseRole);
    const login = useSelector(selectUserLogin);


    const onLogout = () => {
        dispatch(logout());
        sessionStorage.removeItem('userData');
    };

    const isAdmin = checkAccess([ROLE.ADMIN], roleId);

    return (
        <div className={className}>
            <RightAligned>
                {roleId === ROLE.GUEST ? (
                    <Button>
                        <Link to="login">Войти</Link>
                    </Button>
                ) : (
                    <>
                        <UserName>{login}</UserName>

                        <Icon
                            id="fa-sign-out"
                            margin="0 0 0 10px"
                            onClick={onLogout}
                        />
                    </>
                )}
            </RightAligned>
            <RightAligned>
                <Icon
                    id="fa-backward"
                    margin="10px 0 0 0"
                    onClick={() => navigate(-1)}
                />
                {isAdmin && (
                    <>
                        <Link to="/post">
                            <Icon id="fa-file" margin="10px 0 0 10px" />
                        </Link>
                        <Link to="/users">
                            <Icon id="fa-users" margin="10px 0 0 10px" />
                        </Link>
                    </>
                )}
            </RightAligned>
        </div>
    );
};

export const ControlPanel = styled(ControlPanelContainer)`
    @media (max-width: 768px) {
        display: flex;
        justify-content: center;
        gap: 20px;
    }
`;
