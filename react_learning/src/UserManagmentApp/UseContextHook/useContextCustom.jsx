import {useContext} from 'react';
import { UsersContextApi } from './UserContextApi';

export const useContextCustom = () => {
    return useContext(UsersContextApi);
}