import { useState } from "react";
import {Box, Card, Button, CardContent, CardHeader, Typography} from "@mui/material";
import {GridLegacy as Grid} from "@mui/material";
import {styled} from "@mui/material/styles";
import type { DiaryTypes } from "../../types/diaryTypes";

const Container = styled(Box)({
  maxWidth: 960,
  margin: "0 auto",
  padding: "32px 16px",
});

const HeaderRow = styled(Box)({
  marginBottom: 24,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
});

const EmptyText = styled(Typography)({
  marginTop: 32,
  color: "#666",
  textAlign: "center",
});

const DiaryCard = styled(Card)({
  height: "100%",
  display: "flex",
  flexDirection: "column",
});



function Body(){
    const [diaries, setDiaries] = useState<DiaryTypes[]>([
        {
            id: "1",
            date: "2025-11-05",
            title: "오늘의 일기",
            content: "오늘은 타입 스크립트 기반 다이어리 웹을 만들어보기 시작했다."
        },
        {
            id: "2",
            date: "2025-11-15",
            title: "오늘의 일기2",
            content: "google material ui 라이버러리를 사용해서 카드뷰로 구현해보자."
        },
        {
            id: "3",
            date: "2025-11-25",
            title: "실험용",
            content: "텍스트가 길어지면 카드뷰도 같이 늘어나는지 실험을 하기 위해서 길게 써보고 있음 근데 이건 내가 원하는 카드뷰가 아닌데 세로가 아니라 가로 형식으로 고정 크기 배치가 되면 좋겠는데 그렇게 수정을 해보자 타입 스크립트 어렵다 타입을 꼭 명시를 해야된다니 복잡하다 인터페이스도 거의 안 써봐서 잘 모르겠어 어렵다 파이팅"
        }
    ]);

    const handleDiary = () => {
        const title = window.prompt("일기 제목을 입력해주세요!");
        if (!title) return;

        const content = window.prompt("내용을 입력하세요") ?? "";
        const today = new Date().toISOString().slice(0, 10);

        const newDiary: DiaryTypes = {
            id: crypto.randomUUID(),
            date: today,
            title,
            content,
        };

        setDiaries((prev) => [newDiary, ...prev]);
    };

    return (
        <Container>
            <HeaderRow>
                <Typography variant="h5" component="h2">
                    나의 다이어리
                </Typography>
                <Button variant="contained" onClick={handleDiary}>
                    + 새 다이어리
                </Button>
            </HeaderRow>

            {diaries.length === 0 ? (
            <EmptyText>아직 작성한 다이어리가 없어요. 첫 다이어리를 써볼까요?</EmptyText>
            ) : (
            <Grid container spacing={2}>
                {diaries.map((diary) => (
                <Grid item xs={12} sm={6} md={4} key={diary.id}>
                    <DiaryCard>
                    <CardHeader
                        title={diary.title}
                        subheader={diary.date}
                        sx={{ pb: 0.5 }} 
                    />
                    <CardContent>
                        <Typography variant="body2" color="text.secondary">
                        {diary.content.length > 80
                            ? diary.content.slice(0, 80) + "..."
                            : diary.content}
                        </Typography>
                    </CardContent>
                    </DiaryCard>
                </Grid>
                ))}
            </Grid>
            )}
        </Container>
    );
}

export default Body;