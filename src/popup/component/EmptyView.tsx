import styled from "styled-components";

const Container = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const Icon = styled.img`
  display: block;
`;

const Tip = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSizeDesc};
  line-height: 14px;
  color: ${({ theme }) => theme.colors.textTertiary};
  margin: 10px 0px 0px;
`;

interface EmptyViewProps {
  message: string;
  className?: string;
}

export default function EmptyView({ message, className }: EmptyViewProps) {
  return (
    <Container className={className}>
      <Icon src="/img/icon_empty.svg" alt="" />
      <Tip>{message}</Tip>
    </Container>
  );
}
