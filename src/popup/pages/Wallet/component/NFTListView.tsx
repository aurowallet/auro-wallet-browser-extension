import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import i18n from "i18next";
import { useAppDispatch, useAppSelector } from "@/hooks/useStore";
import EmptyView from "@/popup/component/EmptyView";
import Toast from "@/popup/component/Toast";
import {
  type ILocalNFTItem,
  groupOwnedNFTs,
  readNFTListCache,
} from "@/utils/nft";

import styled, { css, keyframes } from "styled-components";

import { dismissNFTError, nftListKey } from "@/reducers/nft";

export type NFTItem = ILocalNFTItem;

const StyledNFTGrid = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1 0 auto;
  min-height: 160px;
  border-top: 0.5px solid rgba(0, 0, 0, 0.1);
  background: #ffffff;
`;

const StyledNFTRow = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 50px;
  padding: 12px 48px 14px;
  &:not(:last-child):not(:has([aria-busy="true"])) {
    border-bottom: 0.5px solid rgba(0, 0, 0, 0.1);
  }
`;

const StyledNFTItem = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
`;

const nftPreviewShimmer = keyframes`
  0% { background-position: -144px 0; }
  100% { background-position: 144px 0; }
`;

const StyledNFTPreview = styled.div`
  width: 72px;
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  overflow: hidden;
`;

const nftPreviewLoadingCss = css`
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 144px 100%;
  animation: ${nftPreviewShimmer} 1.2s ease-in-out infinite;
`;

const StyledNFTSkeleton = styled.div`
  width: 72px;
  height: 72px;
  justify-self: center;
  ${nftPreviewLoadingCss}
`;

const StyledNFTPreviewInner = styled.div<{ $loading?: boolean }>`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  ${(props) => props.$loading && nftPreviewLoadingCss}
`;

const StyledNFTPreviewImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const StyledNFTFallbackImg = styled.img`
  width: 60px;
  height: 60px;
  object-fit: contain;
`;

const StyledNFTName = styled.div`
  max-width: 100%;
  margin-top: 6px;
  color: rgba(0, 0, 0, 0.8);
  font-size: 14px;
  font-weight: 400;
  line-height: 18px;
  text-align: center;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const StyledNFTOwnedCount = styled.div`
  font-size: 12px;
  color: #808080;
  margin-top: 4px;
`;

const NFTListView = () => {
  const navigate = useNavigate();
  const owner = useAppSelector(
    (state) => state.accountInfo.currentAccount.address,
  );
  const network = useAppSelector(
    (state) => state.network.currentNode.networkID,
  );
  const key = nftListKey(network || "", owner || "");
  const entry = useAppSelector((state) => state.nft.lists[key]);
  const cached = useMemo(
    () => (entry?.loaded || !network || !owner ? undefined : readNFTListCache(key)),
    [key, entry?.loaded, network, owner],
  );
  const result = entry?.loaded || entry?.items.length ? entry : cached;
  const loading = !entry?.silentRefresh &&
    (entry?.status === "loading" || (!result && entry?.status !== "error"));
  const dispatch = useAppDispatch();
  const lastNotice = useRef<string | undefined>(undefined);
  const noticeId = entry?.status === "error" && !result ? entry.errorNoticeId : undefined;
  useEffect(() => {
    if (!noticeId || lastNotice.current === noticeId) return;
    lastNotice.current = noticeId;
    dispatch(dismissNFTError(key, noticeId));
    Toast.info(i18n.t("nodeError"));
  }, [dispatch, key, noticeId]);
  const groups = useMemo(() => {
    const names = new Intl.Collator(i18n.language?.replace("_", "-") || "en", {
      numeric: true,
      sensitivity: "base",
    });
    return groupOwnedNFTs(result?.items || [], network || "", owner || "").sort(
      (a, b) =>
        names.compare(a.representative.name, b.representative.name) ||
        (a.key < b.key ? -1 : a.key > b.key ? 1 : 0),
    );
  }, [result?.items, network, owner, i18n.language]);
  const cells = loading ? [...groups, null] : groups;
  const nftRows = [];
  for (let index = 0; index < cells.length; index += 2)
    nftRows.push(cells.slice(index, index + 2));
  const onClickNFT = useCallback(
    (nft: NFTItem) => {
      navigate("/nft_detail", { state: { nft } });
    },
    [navigate],
  );

  if (!network || !owner) return null;
  return (
    <StyledNFTGrid>
      {!loading && !groups.length && (
        <EmptyView message={i18n.t("noNFT")} />
      )}
      {nftRows.map((row, rowIndex) => (
        <StyledNFTRow key={rowIndex} aria-busy={row.includes(null)}>
          {row.map((group) => group ? (
            <StyledNFTItem key={group.key} onClick={() => onClickNFT(group.representative)}>
              <NFTPreview imageUrl={group.representative.imageUrl} name={group.representative.name} />
              <StyledNFTName>{group.representative.name}</StyledNFTName>
              <StyledNFTOwnedCount>
                {i18n.t("nftOwnedCount", { count: group.items.length })}
              </StyledNFTOwnedCount>
            </StyledNFTItem>
          ) : (
            <StyledNFTSkeleton key="loading" role="status" aria-label={i18n.t("loading")} />
          ))}
        </StyledNFTRow>
      ))}
    </StyledNFTGrid>
  );
};

const NFTPreview = ({
  imageUrl,
  name,
}: {
  imageUrl?: string;
  name: string;
}) => {
  const [loading, setLoading] = useState(!!imageUrl);
  const [failed, setFailed] = useState(!imageUrl);

  useEffect(() => {
    setLoading(!!imageUrl);
    setFailed(!imageUrl);
  }, [imageUrl]);

  const onLoad = useCallback(() => {
    setLoading(false);
  }, []);

  const onError = useCallback(() => {
    setLoading(false);
    setFailed(true);
  }, []);

  return (
    <StyledNFTPreview>
      {failed ? (
        <StyledNFTFallbackImg src="/img/mina_color.svg" alt={name} />
      ) : (
        <StyledNFTPreviewInner $loading={loading} aria-busy={loading}>
          <StyledNFTPreviewImg
            src={imageUrl}
            alt={name}
            loading="lazy"
            decoding="async"
            crossOrigin="anonymous"
            onLoad={onLoad}
            onError={onError}
          />
        </StyledNFTPreviewInner>
      )}
    </StyledNFTPreview>
  );
};

export default NFTListView;
