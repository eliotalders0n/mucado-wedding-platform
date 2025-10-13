import { useState, useEffect, useRef } from "react";
import {
  Box,
  Text,
  HStack,
  VStack,
  IconButton,
  Slider,
  SliderTrack,
  SliderFilledTrack,
  SliderThumb,
  Spinner,
  useBreakpointValue,
} from "@chakra-ui/react";
import {
  FiPlay,
  FiPause,
  FiSkipBack,
  FiSkipForward,
  FiVolume2,
  FiVolumeX,
  FiVolume1,
} from "react-icons/fi";
import { formatTime } from "../../../utils/photoUtils";

/**
 * Custom video player component with playback controls
 * @param {string} src - Video source URL
 * @param {string} contentType - Video MIME type
 */
export default function VideoPlayer({ src, contentType }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [controlsTimeout, setControlsTimeout] = useState(null);
  const [volume, setVolume] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  const isMobile = useBreakpointValue({ base: true, md: false });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateTime = () => setCurrentTime(video.currentTime);
    const updateDuration = () => {
      setDuration(video.duration);
      setIsLoading(false);
    };
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => setIsPlaying(false);
    const handleLoadStart = () => setIsLoading(true);
    const handleCanPlay = () => setIsLoading(false);

    video.addEventListener('timeupdate', updateTime);
    video.addEventListener('loadedmetadata', updateDuration);
    video.addEventListener('play', handlePlay);
    video.addEventListener('pause', handlePause);
    video.addEventListener('ended', handleEnded);
    video.addEventListener('loadstart', handleLoadStart);
    video.addEventListener('canplay', handleCanPlay);

    return () => {
      video.removeEventListener('timeupdate', updateTime);
      video.removeEventListener('loadedmetadata', updateDuration);
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('pause', handlePause);
      video.removeEventListener('ended', handleEnded);
      video.removeEventListener('loadstart', handleLoadStart);
      video.removeEventListener('canplay', handleCanPlay);
    };
  }, []);

  const togglePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
    } else {
      video.play();
    }
  };

  const handleSeek = (newTime) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handleRewind = () => {
    const video = videoRef.current;
    if (!video) return;
    const newTime = Math.max(0, video.currentTime - 10);
    video.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handleFastForward = () => {
    const video = videoRef.current;
    if (!video) return;
    const newTime = Math.min(duration, video.currentTime + 10);
    video.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handleVolumeChange = (newVolume) => {
    const video = videoRef.current;
    if (!video) return;
    video.volume = newVolume;
    setVolume(newVolume);
    if (newVolume > 0 && isMuted) {
      setIsMuted(false);
      video.muted = false;
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const newMutedState = !isMuted;
    video.muted = newMutedState;
    setIsMuted(newMutedState);
  };

  const showControlsTemporarily = () => {
    setShowControls(true);
    if (controlsTimeout) {
      clearTimeout(controlsTimeout);
    }
    const timeout = setTimeout(() => {
      if (isPlaying) {
        setShowControls(false);
      }
    }, 5000);
    setControlsTimeout(timeout);
  };

  const handleMouseMove = () => {
    showControlsTemporarily();
  };

  const handleVideoClick = () => {
    togglePlayPause();
    showControlsTemporarily();
  };

  const handleTouchStart = () => {
    showControlsTemporarily();
  };

  return (
    <Box
      position="relative"
      w="100%"
      maxW="100%"
      maxH="70vh"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setShowControls(true)}
      onTouchStart={handleTouchStart}
      onClick={handleVideoClick}
      cursor="pointer"
      borderRadius="xl"
      overflow="hidden"
      boxShadow="2xl"
      bg="black"
    >
      {/* Video Element */}
      <video
        ref={videoRef}
        src={src}
        type={contentType}
        style={{
          width: "100%",
          maxHeight: "70vh",
          objectFit: "contain",
          display: "block",
        }}
      />

      {/* Loading Spinner */}
      {isLoading && (
        <Box
          position="absolute"
          top="50%"
          left="50%"
          transform="translate(-50%, -50%)"
          zIndex={2}
        >
          <Spinner
            size="xl"
            thickness="4px"
            speed="0.65s"
            color="white"
            emptyColor="whiteAlpha.300"
          />
        </Box>
      )}

      {/* Center Play Button (when paused) */}
      {!isPlaying && !isLoading && showControls && (
        <Box
          position="absolute"
          top="50%"
          left="50%"
          transform="translate(-50%, -50%)"
          zIndex={2}
          onClick={(e) => {
            e.stopPropagation();
            togglePlayPause();
          }}
        >
          <IconButton
            icon={<FiPlay size="32px" />}
            size="lg"
            isRound
            bg="white"
            color="black"
            _hover={{
              bg: "gray.100",
              transform: "scale(1.1)",
            }}
            _active={{
              transform: "scale(0.95)",
            }}
            transition="all 0.2s"
            boxShadow="0 8px 32px rgba(0, 0, 0, 0.4)"
            aria-label="Play video"
            w="80px"
            h="80px"
          />
        </Box>
      )}

      {/* Gradient Overlay for Better Control Visibility */}
      <Box
        position="absolute"
        bottom={0}
        left={0}
        right={0}
        h="150px"
        bgGradient="linear(to-t, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.6) 50%, transparent 100%)"
        opacity={showControls ? 1 : 0}
        transition="opacity 0.3s ease"
        pointerEvents="none"
      />

      {/* Custom Controls Overlay */}
      <Box
        position="absolute"
        bottom={0}
        left={0}
        right={0}
        px={{ base: 3, md: 6 }}
        py={{ base: 3, md: 4 }}
        opacity={showControls ? 1 : 0}
        transition="opacity 0.3s ease"
        onClick={(e) => e.stopPropagation()}
        zIndex={3}
      >
        {/* Progress Bar */}
        <Box mb={4}>
          <Slider
            aria-label="Video progress"
            value={currentTime}
            min={0}
            max={duration || 100}
            onChange={handleSeek}
            focusThumbOnChange={false}
          >
            <SliderTrack
              bg="rgba(255, 255, 255, 0.3)"
              h="4px"
              borderRadius="full"
            >
              <SliderFilledTrack bg="white" />
            </SliderTrack>
            <SliderThumb
              bg="white"
              boxSize="14px"
              boxShadow="0 2px 8px rgba(0,0,0,0.3)"
              transition="all 0.2s"
              _hover={{
                transform: "scale(1.2)",
                boxShadow: "0 2px 12px rgba(0,0,0,0.4)",
              }}
            />
          </Slider>
        </Box>

        {/* Control Buttons - Centered */}
        <VStack spacing={3}>
          <HStack spacing={{ base: 3, md: 4 }} justify="center">
            {/* Rewind 10s */}
            <IconButton
              icon={<FiSkipBack size="20px" />}
              size={{ base: "md", md: "lg" }}
              variant="ghost"
              color="white"
              onClick={handleRewind}
              aria-label="Rewind 10 seconds"
              bg="rgba(255, 255, 255, 0.1)"
              backdropFilter="blur(8px)"
              _hover={{
                bg: "rgba(255, 255, 255, 0.2)",
                transform: "translateY(-2px)",
              }}
              _active={{
                transform: "translateY(0)",
              }}
              transition="all 0.2s"
              borderRadius="lg"
            />

            {/* Play/Pause */}
            <IconButton
              icon={isPlaying ? <FiPause size="24px" /> : <FiPlay size="24px" />}
              size="lg"
              variant="ghost"
              color="white"
              onClick={togglePlayPause}
              aria-label={isPlaying ? "Pause" : "Play"}
              bg="rgba(255, 255, 255, 0.2)"
              backdropFilter="blur(8px)"
              _hover={{
                bg: "rgba(255, 255, 255, 0.3)",
                transform: "scale(1.05)",
              }}
              _active={{
                transform: "scale(0.95)",
              }}
              transition="all 0.2s"
              borderRadius="lg"
              boxShadow="0 4px 12px rgba(0, 0, 0, 0.2)"
            />

            {/* Fast Forward 10s */}
            <IconButton
              icon={<FiSkipForward size="20px" />}
              size={{ base: "md", md: "lg" }}
              variant="ghost"
              color="white"
              onClick={handleFastForward}
              aria-label="Fast forward 10 seconds"
              bg="rgba(255, 255, 255, 0.1)"
              backdropFilter="blur(8px)"
              _hover={{
                bg: "rgba(255, 255, 255, 0.2)",
                transform: "translateY(-2px)",
              }}
              _active={{
                transform: "translateY(0)",
              }}
              transition="all 0.2s"
              borderRadius="lg"
            />

            {/* Volume Control - Desktop */}
            {!isMobile && (
              <>
                <IconButton
                  icon={
                    isMuted || volume === 0 ? (
                      <FiVolumeX size="20px" />
                    ) : volume < 0.5 ? (
                      <FiVolume1 size="20px" />
                    ) : (
                      <FiVolume2 size="20px" />
                    )
                  }
                  size={{ base: "md", md: "lg" }}
                  variant="ghost"
                  color="white"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute" : "Mute"}
                  bg="rgba(255, 255, 255, 0.1)"
                  backdropFilter="blur(8px)"
                  _hover={{
                    bg: "rgba(255, 255, 255, 0.2)",
                  }}
                  transition="all 0.2s"
                  borderRadius="lg"
                />
                <Box w="100px">
                  <Slider
                    aria-label="Volume"
                    value={isMuted ? 0 : volume}
                    min={0}
                    max={1}
                    step={0.1}
                    onChange={handleVolumeChange}
                    focusThumbOnChange={false}
                  >
                    <SliderTrack
                      bg="rgba(255, 255, 255, 0.3)"
                      h="4px"
                      borderRadius="full"
                    >
                      <SliderFilledTrack bg="white" />
                    </SliderTrack>
                    <SliderThumb
                      bg="white"
                      boxSize="12px"
                      boxShadow="0 2px 6px rgba(0,0,0,0.3)"
                    />
                  </Slider>
                </Box>
              </>
            )}

            {/* Volume Control - Mobile (Mute Button Only) */}
            {isMobile && (
              <IconButton
                icon={
                  isMuted || volume === 0 ? (
                    <FiVolumeX size="20px" />
                  ) : (
                    <FiVolume2 size="20px" />
                  )
                }
                size="md"
                variant="ghost"
                color="white"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute" : "Mute"}
                bg="rgba(255, 255, 255, 0.1)"
                backdropFilter="blur(8px)"
                _hover={{
                  bg: "rgba(255, 255, 255, 0.2)",
                }}
                transition="all 0.2s"
                borderRadius="lg"
              />
            )}
          </HStack>

          {/* Time Display */}
          <Box
            px={{ base: 3, md: 4 }}
            py={2}
            bg="rgba(0, 0, 0, 0.5)"
            borderRadius="md"
            backdropFilter="blur(8px)"
            border="1px solid"
            borderColor="whiteAlpha.200"
          >
            <Text
              color="white"
              fontSize={{ base: "xs", md: "sm" }}
              fontFamily="mono"
              fontWeight="medium"
            >
              {formatTime(currentTime)} / {formatTime(duration)}
            </Text>
          </Box>
        </VStack>
      </Box>
    </Box>
  );
}
