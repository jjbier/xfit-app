import { ReactElement } from 'react';
import {Button, Stack, SxProps} from '@mui/material';
import LanguageMenu from './LanguageMenu';
import NotificationMenu from './NotificationMenu';
import ProfileMenu from './ProfileMenu';
import ThemeToggler from './ThemeToggler';
import IconifyIcon from "../../../components/base/IconifyIcon";
import { useNavigate } from "react-router";
import paths from "../../../routes/paths";

interface AppbarActionItemsProps {
  sx?: SxProps;
  searchComponent?: ReactElement;
}

const AppbarActionItems = ({ sx, searchComponent }: AppbarActionItemsProps) => {
  let navigate = useNavigate();
  return (
    <Stack
      className="action-items"
      spacing={1}
      sx={{
        alignItems: 'center',
        ml: 'auto',
        ...sx,
      }}
    >
      {searchComponent}
      <LanguageMenu />
        <Button color="neutral" variant="text" shape="circle" onClick={e => {navigate(paths.import)} }>
            <IconifyIcon icon='material-symbols:cloud-upload' sx={{ fontSize: 24 }} />
        </Button>
      <NotificationMenu />
      <ProfileMenu />
    </Stack>
  );
};

export default AppbarActionItems;
