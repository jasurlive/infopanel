// icon names the API sends for info cards (lib/demo.ts uses them too)
// add a name here. unknown names fall back to the info icon
// icons: https://react-icons.github.io/react-icons/
import type { IconType } from 'react-icons'
import { FaBolt, FaFirstAid, FaInfoCircle, FaRestroom, FaUtensils, FaWifi } from 'react-icons/fa'
import { FaPersonWalkingLuggage } from 'react-icons/fa6'
import { MdOutlineBabyChangingStation, MdSmokeFree, MdVolumeOff } from 'react-icons/md'

const ICONS: Record<string, IconType> = {
  info: FaInfoCircle,
  food: FaUtensils,
  wifi: FaWifi,
  power: FaBolt,
  luggage: FaPersonWalkingLuggage,
  baby: MdOutlineBabyChangingStation,
  wc: FaRestroom,
  no_smoking: MdSmokeFree,
  first_aid: FaFirstAid,
  quiet: MdVolumeOff,
}

export const iconFor = (name: string): IconType => ICONS[name] ?? FaInfoCircle
