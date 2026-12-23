import styled from 'styled-components';
import EmptyView from '../../component/EmptyView';

export const StyledRowContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 54px;

  span {
    font-weight: ${({ theme }) => theme.typography.fontWeightSemiBold};
    font-size: ${({ theme }) => theme.typography.fontSizeTitleSmall};
    color: ${({ theme }) => theme.colors.textBlack};
    word-break: break-all;
  }

  img {
    cursor: pointer;
    &:hover {
      opacity: 0.6;
    }
  }
`;

export const StyledEmptyView = styled(EmptyView)`
  padding-bottom: 58px;
`;
