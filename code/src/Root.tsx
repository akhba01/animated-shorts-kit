// Registers the videos. Story = src/videos/<VIDEO>/ (engine), or src/sakuga/ (60 fps 9:16 sakuga short).
import {Composition} from 'remotion';
import {Video, TOTAL} from './engine/render/Video';
import {Sakuga} from './sakuga/Sakuga';
import {ModelSheet} from './sakuga/ModelSheet';
import {TOTAL as SAKUGA_TOTAL} from './sakuga/story';
export const Root = () => (<>
  <Composition id="Video" component={Video} durationInFrames={TOTAL} fps={30} width={1080} height={1920} />
  <Composition id="Preview" component={Video} durationInFrames={TOTAL} fps={30} width={540} height={960} />
  <Composition id="Sakuga" component={Sakuga} durationInFrames={SAKUGA_TOTAL} fps={60} width={1080} height={1920} />
  <Composition id="SakugaPreview" component={Sakuga} durationInFrames={SAKUGA_TOTAL} fps={60} width={540} height={960} />
  <Composition id="ModelSheet" component={ModelSheet} durationInFrames={2} fps={60} width={1080} height={1920} />
</>);
