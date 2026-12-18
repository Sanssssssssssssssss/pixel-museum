import EmblaCarousel from 'embla-carousel'
import {animate,stagger,spring} from 'motion'
import '@shoelace-style/shoelace/dist/components/button/button.js'
import '@shoelace-style/shoelace/dist/components/select/select.js'
import '@shoelace-style/shoelace/dist/components/option/option.js'
import '@shoelace-style/shoelace/dist/components/tooltip/tooltip.js'
import '@shoelace-style/shoelace/dist/themes/light.css'
import {House,LibraryBig,NotebookPen,Save,ScanSearch,Search,SlidersHorizontal,Heart,Dices,ChevronRight,ChevronLeft,X,FolderOpen,Check,Plus,HardDrive,Flag,Gamepad2,Star,RefreshCcw,ArrowDownToLine,ChevronDown,ChevronsLeft,ChevronsRight,Archive,SquareArrowOutUpRight,ArrowUpRight,Disc3,Filter,Command,CirclePause,Play,LoaderCircle,createElement} from 'lucide'
const icons={home:House,games:LibraryBig,notes:NotebookPen,saves:Save,want:ScanSearch,search:Search,tools:SlidersHorizontal,heart:Heart,shuffle:Dices,right:ChevronRight,left:ChevronLeft,close:X,folder:FolderOpen,check:Check,plus:Plus,disk:HardDrive,flag:Flag,pad:Gamepad2,star:Star,sync:RefreshCcw,download:ArrowDownToLine,more:ChevronDown,prev:ChevronsLeft,next:ChevronsRight,box:Archive,external:SquareArrowOutUpRight,out:ArrowUpRight,disc:Disc3,filter:Filter,cmd:Command,pause:CirclePause,play:Play,loader:LoaderCircle}
let memo={}
window.ic=function(n,s=18){
 let key=n+s
 if(memo[key])return memo[key]
 let el=createElement(icons[n]);el.setAttribute('height',s);el.setAttribute('width',s);el.setAttribute('stroke-width','1.9');el.setAttribute('aria-hidden','true')
 return memo[key]=el.outerHTML
}
window.fx={animate,stagger,spring,EmblaCarousel}