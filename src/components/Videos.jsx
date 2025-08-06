import React from "react";
import { Grid, Box } from "@mui/material";

import { ChannelCard, Loader, VideoCard } from "./";

const Videos = ({ videos, direction }) => {
  if (!videos?.length) return <Loader />;

  return (
    <Grid
      container
      spacing={2}
      direction={direction || "row"}
      justifyContent="space-between"
      alignItems="start"
    >
      {videos.map((item, idx) => (
        <Grid
          item
          xs={12}
          sm={6}
          md={4}
          lg={3}
          key={idx}
          sx={{ display: "flex", justifyContent: "center" }}
        >
          <Box>
            {item.id.videoId && <VideoCard video={item} />}
            {item.id.channelId && <ChannelCard channelDetail={item} />}
          </Box>
        </Grid>
      ))}
    </Grid>
  );
};

export default Videos;