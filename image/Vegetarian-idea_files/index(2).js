function init(){

	const width = 300;
	const height = 250;
	let timeline;
	let logo10g_timeline;
	let disc1, disc1_style, disc2, disc2_style, leg, leg_style;
	const creative = myFT.instantAds.creative.toLowerCase();

	let callOutWidth;
	let callOutX;
	let callOnOut;
	let bubbleStatus = 'out';

	let splitTextType = "perChar";

	IDsToVars();

	// POPULATE IMAGES / SVGs
	insertImage(bg, myFT.instantAds.bg, myFT.instantAds.bg_style, true);
	insertImage(bg_ef, myFT.instantAds.bg_ef, myFT.instantAds.bg_ef_style, true);
	insertImage(adImage, myFT.instantAds.adImage, myFT.instantAds.adImage_style, true);
	insertImage(logo, myFT.instantAds.logo, myFT.instantAds.logo_style, true);
	insertImage(logo_ef, myFT.instantAds.logo_ef, myFT.instantAds.logo_ef_style, true);
	
	// POPULATE COPY( and their styling if declared in manifest.js )
	insertCopy(f1_copy, myFT.instantAds.f1_copy, myFT.instantAds.f1_copy_style);
	insertCopy(f2_copy, myFT.instantAds.f2_copy, myFT.instantAds.f2_copy_style);
	insertCopy(f3_copy, myFT.instantAds.f3_copy, myFT.instantAds.f3_copy_style);
	insertCopy(disclaimer1, myFT.instantAds.disclaimer1, myFT.instantAds.disclaimer1_style);
	insertCopy(disclaimer2, myFT.instantAds.disclaimer2, myFT.instantAds.disclaimer2_style);
	insertCopy(legal, myFT.instantAds.legal, myFT.instantAds.legal_style);
	insertCopy(ctaCopy, myFT.instantAds.ctaCopy, myFT.instantAds.ctaCopy_style);

	// POPULATE OFFER COPY, etc. ( and their styling if declared in manifest.js )
	insertCopy(offer_sideBar, myFT.instantAds.offer_sideBar, myFT.instantAds.offer_sideBar_style);
	insertCopy(offer_title, myFT.instantAds.offer_title, myFT.instantAds.offer_title_style);
	insertCopy(offer_dollarSign, myFT.instantAds.offer_dollarSign, myFT.instantAds.offer_dollarSign_style);
	insertCopy(offer_price, myFT.instantAds.offer_price, myFT.instantAds.offer_price_style);
	insertCopy(offer_cents, myFT.instantAds.offer_cents, myFT.instantAds.offer_cents_style);
	insertCopy(offer_terms, myFT.instantAds.offer_terms, myFT.instantAds.offer_terms_style);
	insertCopy(offer_agree, myFT.instantAds.offer_agree, myFT.instantAds.offer_agree_style);
	insertCopy(offer_boltCopy, myFT.instantAds.offer_boltCopy, myFT.instantAds.offer_boltCopy_style);

	insertImage(offer_boltImage, myFT.instantAds.offer_boltImage, myFT.instantAds.offer_boltImage_style, true);

	insertCopy(call_out, myFT.instantAds.call_out, myFT.instantAds.call_out_style);

	call_out_container.style.borderTopLeftRadius = '22px';
	call_out.style.borderTopLeftRadius = '22px';
	borderGlow.style.borderTopLeftRadius = '22px';

	disc1 = myFT.instantAds.disclaimer1;
	disc1_style = myFT.instantAds.disclaimer1_style;
	disc2 = myFT.instantAds.disclaimer2;
	disc2_style = myFT.instantAds.disclaimer2_style;
	leg = myFT.instantAds.legal;
	leg_style = myFT.instantAds.legal_style;

	wrapper.className = 'show';
	initClickTag();

	myFT.on("load", function(){
		initAnimation();
		startAnimation();
		fireReportingEvent();
	});
	
	function initAnimation() {

		gsap.set([ctaCopy, f1_copy, f2_copy, f3_copy, adImage, offer, disclaimer1, disclaimer2, borderGlow,legal, bg_ef, logo_ef, call_out, borderGlow], {alpha:0});

		gsap.set(call_out, {x:'+=' + callOutWidth});
		gsap.set('.call_out_container', {x:'-=' + callOutWidth});

		timeline = gsap.timeline( {
			delay:.2,
			onComplete: onAnimationComplete
		} );

		timeline.pause();

		// frame 1
		// timeline.add(function(){
		// 	gsap.delayedCall(6, function(){
		// 		 calloutBubbleIn(1);
		// 	});
		// })

		timeline.to([f1_copy, adImage], {duration:.6, alpha:1, ease:Cubic.easeInOut}, "0")
		timeline.to(disclaimer1, {duration:.6, alpha:1, ease:Cubic.easeInOut}, "-=0.5")

		// frame 2
		// timeline.to(f1_copy, {duration:.6, alpha:0, ease:Cubic.easeInOut}, "+=1.5")
		// timeline.add(function(){
		// 	if (disc1 !== disc2) {
		// 		gsap.to(disclaimer1, .6, {alpha:0, ease:Cubic.easeInOut});
		// 	} else if (disc1_style !== disc2_style) {
		// 	    gsap.to(disclaimer1, .6, {alpha:0, ease:Cubic.easeInOut});
		// 	}
		// }, "-=.6")

		// timeline.to(f2_copy, {duration:.6, alpha:1, ease:Cubic.easeInOut}, "-=.1")
		// timeline.add(function(){
		// 	if (disc1 !== disc2) {
		// 		gsap.to(disclaimer2, .6, {alpha:1, ease:Cubic.easeInOut});
		// 	} else if (disc1_style !== disc2_style) {
		// 	    gsap.to(disclaimer2, .6, {alpha:1, ease:Cubic.easeInOut});
		// 	}
		// }, "-=.6")
		// timeline.to(adImage, {duration:.6, alpha:1, ease:Cubic.easeInOut}, "-=.5")

		// frame 3
		if(creative === 'no offer'){
		
			timeline.to([f1_copy, disclaimer1, disclaimer2], {duration:.8, alpha:0, ease:Cubic.easeInOut}, "+=2.6")
			// timeline.to(logo_ef, {duration:.6, alpha:1, y:0, ease:Cubic.easeInOut}, "-=.4")
			timeline.to(adImage, {duration:.6, x:23, y:-17, scale:0.71, ease:Cubic.easeInOut}, "-=.6")
			timeline.to(bg_ef, {duration:.6, alpha:1, ease:Cubic.easeInOut}, "-=.6")
			timeline.add(function(){
				if(disc2 === leg && disc2_style === leg_style){
					gsap.to(legal, .6, {alpha:1, ease:Cubic.easeInOut})
				}
			}, "-=.6")
			timeline.to(['#offer', f3_copy, offer_title, offer_boltCopy], {duration:.6, alpha:1, ease:Cubic.easeInOut}, "-=.5")
			timeline.to(ctaCopy, {duration:.6, alpha:1, ease:Cubic.easeInOut}, "-=.5")
			timeline.to(legal, {duration:.6, alpha:1, ease:Cubic.easeInOut}, "-=.5")

		}else if(creative === 'offer'){

			timeline.to([f2_copy, disclaimer1, disclaimer2, adImage], {duration:.6, alpha:0, ease:Cubic.easeInOut}, "+=2.4")
			timeline.to(logo_ef, {duration:.6, alpha:1, y:-32, ease:Cubic.easeInOut}, "-=.4")
			timeline.to(logo, {duration:.6, alpha:0, y:-32, ease:Cubic.easeInOut}, "-=.6")
			timeline.to(bg_ef, {duration:.6, alpha:1, ease:Cubic.easeInOut}, "-=.6")
			timeline.add(function(){
				if(disc2 === leg && disc2_style === leg_style){
					gsap.to(legal, .6, {alpha:1, ease:Cubic.easeInOut})
				}
			}, "-=.6")
			timeline.to([f3_copy, offer], {duration:.6, alpha:1, ease:Cubic.easeInOut}, "-=.5")
			timeline.to(ctaCopy, {duration:.6, alpha:1, ease:Cubic.easeInOut}, "-=.5")
			timeline.to(legal, {duration:.6, alpha:1, ease:Cubic.easeInOut}, "-=.5")

		}
	};

	function IDsToVars(){
		let allElements = document.getElementsByTagName("*");

		for (let q = 0; q<allElements.length; q++){
			let el = allElements[q];
			if (el.id){
				window[el.id]=document.getElementById(el.id);
				el.style.position = "absolute";
				
			}
		}
	};

	function initClickTag () {

		myFT.applyClickTag(wrapper, 1);

		// wrapper.onmouseover = function(){
		// 	if(endFrameReached === true){
		// 		TweenMax.to(ctaOver, .1, {alpha:1});
		// 	}
		// };

		// wrapper.onmouseout = function(){
		// 	TweenMax.to(ctaOver, .1, {alpha:0});
		// }

	};

	function insertCopy(_target, _copy, _style){

		let _breakStr = _style.split(',');
		let _len = _breakStr.length;

		_target.innerHTML = _copy;

		let _styleValue;

		for(let i = 0; i < _len; i ++){

			let _a;

			if (_target === call_out) {
				
				if (_breakStr[i].search('callOnOut:') > -1) {
					// callOnOut can be 'callOn', 'callOut', 'x'
					// callOn = Animate in the Call Out Bubble
					// callOut = Animate out the Call Out Bubble
					// x = do nothing
					// Each frame is seperated by '|'  ex: x|callOn|callOut|x|callOn
					_a = _breakStr[i].indexOf(':');
					_styleValue = _breakStr[i].slice(_a + 1);
					callOnOut = _styleValue.toLowerCase().split('|');;
					// console.log(callOnOut);
				} else if (_breakStr[i].search('posX:') > -1) {
					_a = _breakStr[i].indexOf(':');
					_styleValue = _breakStr[i].slice(_a + 1);
					callOutX = parseInt(_styleValue);
					gsap.set(['.call_out_container', borderGlow], {x:parseInt(_styleValue)})
					gsap.set(_target, {x:0})
				} else if (_breakStr[i].search('posY:') > -1) {
					_a = _breakStr[i].indexOf(':');
					_styleValue = _breakStr[i].slice(_a + 1);
					gsap.set(['.call_out_container', borderGlow], {y:parseInt(_styleValue)})
					gsap.set(_target, {y:0})
				}else if (_breakStr[i].search('width:') > -1) {	
					_a = _breakStr[i].indexOf(':');
					_styleValue = _breakStr[i].slice(_a + 1);
					callOutWidth = parseInt(_styleValue);
					gsap.set(['.call_out_container', borderGlow], {width:parseInt(_styleValue)})
				}else if (_breakStr[i].search('height:') > -1) {
					_a = _breakStr[i].indexOf(':');
					_styleValue = _breakStr[i].slice(_a + 1);
					gsap.set(['.call_out_container', borderGlow], {height:parseInt(_styleValue)})
				}else if (_breakStr[i].search('borderLeftRightBottomRadius:') > -1) {
					_a = _breakStr[i].indexOf(':');
					_styleValue = _breakStr[i].slice(_a + 1);
					_target.style.borderTopLeftRadius =  _styleValue + 'px';
					_target.style.borderTopRightRadius =  _styleValue + 'px';
					gsap.set(['.call_out_container', borderGlow], {borderTopRightRadius:parseInt(_styleValue)})
					_target.style.borderBottomRightRadius =  _styleValue + 'px';
					gsap.set(['.call_out_container', borderGlow], {borderBottomRightRadius:parseInt(_styleValue)})
				}else if (_breakStr[i].search('paddingLeft:') > -1) {
					_a = _breakStr[i].indexOf(':');
					_styleValue = _breakStr[i].slice(_a + 1);
					_target.style.paddingLeft =  _styleValue + 'px';
				}else if (_breakStr[i].search('paddingTop:') > -1) {
					_a = _breakStr[i].indexOf(':');
					_styleValue = _breakStr[i].slice(_a + 1);
					_target.style.paddingTop =  _styleValue + 'px';
				}

			}else if(_target === ctaCopy){

				if(_breakStr[i].search('posX:') > -1){

					_a = _breakStr[i].indexOf(':');
					_styleValue = _breakStr[i].slice(_a + 1);
					//_target.style.left = _styleValue + 'px';
					TweenMax.set(_target, {x:parseInt(_styleValue)});
					// TweenMax.set(gleamHolder, {x:parseInt(_styleValue)});

				}else if(_breakStr[i].search('posY:') > -1){
					
					_a = _breakStr[i].indexOf(':');
					_styleValue = _breakStr[i].slice(_a + 1);
					//_target.style.top = _styleValue + 'px';
					TweenMax.set(_target, {y:parseInt(_styleValue)});
					// TweenMax.set(gleamHolder, {y:parseInt(_styleValue)});
					
				
				}

			}else{

				if(_breakStr[i].search('posX:') > -1){

					_a = _breakStr[i].indexOf(':');
					_styleValue = _breakStr[i].slice(_a + 1);
					//_target.style.left = _styleValue + 'px';
					TweenMax.set([_target], {x:parseInt(_styleValue)});
					

				}else if(_breakStr[i].search('posY:') > -1){
					
					_a = _breakStr[i].indexOf(':');
					_styleValue = _breakStr[i].slice(_a + 1);
					//_target.style.top = _styleValue + 'px';
					TweenMax.set(_target, {y:parseInt(_styleValue)})
				
				}

			}

			if(_breakStr[i].search('fontSize:') > -1){
				
				_a = _breakStr[i].indexOf(':');
				_styleValue = _breakStr[i].slice(_a + 1);
				_target.style.fontSize = _styleValue + "px";
			
			}else if(_breakStr[i].search('lineHeight:') > -1){
				
				_a = _breakStr[i].indexOf(':');
				_styleValue = _breakStr[i].slice(_a + 1);
				_target.style.lineHeight = _styleValue + "px";
			
			}else if(_breakStr[i].search('width:') > -1){
				
				_a = _breakStr[i].indexOf(':');
				_styleValue = _breakStr[i].slice(_a + 1);
				_target.style.width = _styleValue + 'px';
			
			}else if(_breakStr[i].search('height:') > -1){
				
				_a = _breakStr[i].indexOf(':');
				_styleValue = _breakStr[i].slice(_a + 1);
				_target.style.height = _styleValue + 'px';
			
			}else if(_breakStr[i].search('fontColor:') > -1){
				
				_a = _breakStr[i].indexOf(':');
				_styleValue = _breakStr[i].slice(_a + 1);
				_target.style.color = _styleValue;
			
			}else if(_breakStr[i].search('shadow:') > -1){
				
				_a = _breakStr[i].indexOf(':');
				_styleValue = _breakStr[i].slice(_a + 1);
				_target.style.textShadow = _styleValue;
			
			}else if(_breakStr[i].search('bgColor:') > -1){
				
				_a = _breakStr[i].indexOf(':');
				_styleValue = _breakStr[i].slice(_a + 1);
				_target.style.backgroundColor = _styleValue;
			
			}else if(_breakStr[i].search('letterSpacing') > -1){

				_a = _breakStr[i].indexOf(':');
				_styleValue = _breakStr[i].slice(_a + 1);
				_target.style.letterSpacing = _styleValue + 'px';

			}else if(_breakStr[i].search('textAlign') > -1){

				_a = _breakStr[i].indexOf(':');
				_styleValue = _breakStr[i].slice(_a + 1);
				_target.style.textAlign = _styleValue;

			}else if(_breakStr[i].search('fontFamily') > -1){
				_a = _breakStr[i].indexOf(':');
				_styleValue = _breakStr[i].slice(_a + 1);
				_target.style.fontFamily = _styleValue;
			
			}else if(_breakStr[i].search('borderRadius') > -1){
				_a = _breakStr[i].indexOf(':');
				_styleValue = _breakStr[i].slice(_a + 1);
				_target.style.borderRadius = _styleValue + 'px';
			}

		}

	}

	function insertImage(_target, _img, _imgStyle, _isBackground){
		if(_isBackground === true){
			// _target.style.width = width + 'px';
			// _target.style.height = height + 'px';
			_target.style.backgroundSize = 'contain';
			_target.style.backgroundImage = "url('" + _img + "')";
		}else{
			_target.innerHTML = '<img src="' + _img + '" />';
		}

		let _img_breakStr = _imgStyle.split(',');
		let _img_len = _img_breakStr.length;

		let _img_styleValue;

		for(let i = 0; i < _img_len; i ++){

			let _a;

			if(_img_breakStr[i].search('scale:') > -1){
				
				_a = _img_breakStr[i].indexOf(':');
				_img_styleValue = _img_breakStr[i].slice(_a + 1);
				TweenMax.set(_target, {scale:_img_styleValue});
			
			}else if(_img_breakStr[i].search('posX:') > -1){
				
				_a = _img_breakStr[i].indexOf(':');
				_img_styleValue = _img_breakStr[i].slice(_a + 1);
				TweenMax.set(_target, {x:_img_styleValue});
				
			}else if(_img_breakStr[i].search('posY:') > -1){
				
				_a = _img_breakStr[i].indexOf(':');
				_img_styleValue = _img_breakStr[i].slice(_a + 1);
				TweenMax.set(_target, {y:_img_styleValue});

			}else if(_img_breakStr[i].search('width:') > -1){
				
				_a = _img_breakStr[i].indexOf(':');
				_img_styleValue = _img_breakStr[i].slice(_a + 1);
				TweenMax.set(_target, {width:_img_styleValue});

			}else if(_img_breakStr[i].search('height:') > -1){
				
				_a = _img_breakStr[i].indexOf(':');
				_img_styleValue = _img_breakStr[i].slice(_a + 1);
				TweenMax.set(_target, {height:_img_styleValue});

			}

		}
			
	}

	function insertSVG(_target, _img){
		_target.innerHTML = '<object id="svg_' + _target.id +'" data="' + _img +  '" type="image/svg+xml"></object>';
		
	}


	function animateArcChevron(_str){
		let h_arcChev = document.getElementById('svg_holder_arcChevron');
		let svg_arcChev = h_arcChev.getSVGDocument();

		let e_arcChevMasky = svg_arcChev.getElementById('arcChevMasky');

		if(_str === 'reveal'){
			gsap.set(e_arcChevMasky, {attr:{x1:600, y1:125, x2:1800, y2:125}});
			gsap.to(e_arcChevMasky, .8, {attr:{x1:-300, y1:125, x2:900, y2:125}, ease:Linear.easeNone, delay:0});
		}

		if(_str === 'hide'){
			gsap.to(e_arcChevMasky, 1, {attr:{x1:-1200, y1:250, x2:-14, y2:250}, ease:Linear.easeNone, delay:0});
		}
		

	}

	function breakString(_str, _type) {

	  let _newString = '';

	  if (_type === 'perWord') {
	    let _s = _str.replace(/ <br>/g, '  ');
	    _s = _s.replace(/ /g, '}');
	    _s = _s.split('}');

	    for (let i = 0; i < _s.length; i++) {
	      if (i === _s.length - 1) {
	        _newString += '<div class="perWord">' + _s[i] + '</div> ';
	      } else {
	        _newString += '<div class="perWord">' + _s[i] + '</div> ';
	      }
	    }

	    _newString = _newString.replace(/<div class="perWord"><\/div>/g, '<br>' );

	   
	  }


	  if (_type === 'perChar') {
	    let _s = _str.replace(/ /g, ']');
	    _s = _s.replace(/<br>/g, '}');
	    _s = _s.split('');

	    for (let i = 0; i < _s.length; i++) {
	      if (i === _s.length - 1) {
	        _newString += '<div class="perChar">' + _s[i] + '</div>';
	      } else {
	        _newString += '<div class="perChar">' + _s[i] + '</div>';
	      }
	    }

	    _newString = _newString.replace(/]/g, ' ');
	    _newString = _newString.replace(/}/g, '<br>');
	    _newString = _newString.replace(/<div class="perChar"><br><\/div>/g, '<br>');
	  
	  }

	  if (_type === 'perLine') {
	    let _s = _str.replace(/<br>/g, '<br>]');
	    _s = _s.split(']');

	    for (let i = 0; i < _s.length; i++) {
	      if (i === _s.length - 1) {
	        _newString += '<div class="perLine">' + _s[i] + '</div> ';
	      } else {
	        _newString += '<div class="perLine">' + _s[i] + '</div> ';
	      }
	    }

	    _newString = _newString.replace(/]/g, '');
	    _newString = _newString.replace(/<br><\/div>/g, '</div>');

	   
	  }

	  return _newString;
	}


	function animateCopy(_holder, _type, _time, _pace, _class){
		let _e = _holder.getElementsByClassName(_class);
		for(let i = 0; i < _e.length; i ++){
			if(_type === 'show'){
				gsap.set(_e[i], {alpha:0});
				gsap.to(_e[i], _time, {alpha:1, ease:Cubic.easeInOut, delay: i/_pace});
			}else{
				gsap.to(_e[i], _time, {alpha:0, ease:Cubic.easeInOut, delay: i/_pace});
				
			}
		}
	}

	function animateCopyGlow(_holder, _type, _time, _pace, _class){
		let _e = _holder.getElementsByClassName(_class);
		for(let i = 0; i < _e.length; i ++){
			if(_type === 'show'){
				gsap.set(_e[i], {alpha:0});
				gsap.to(_e[i], _time, {alpha:1, ease:Cubic.easeInOut, delay: i/_pace});
			}else{
				gsap.to(_e[i], _time, {alpha:0, ease:Cubic.easeInOut, delay: i/_pace});
				
			}
		}
	}

	///calloutBubbleIn anim
	function calloutBubbleIn(f) {
		// if(callOnOut[f] == 'callon' && bubbleStatus =='out'){
		// 	bubbleStatus ='on';
		// 	const tl = gsap.timeline();
		// 	tl	
		// 	.add("coIn")
		// 	.set(calloutFrame, {opacity:1})
		// 	.to(call_out, 0.75,{x:'-=' + callOutWidth, ease:"Cubic.easeInOut"}, "coIn+=0.0")
		// 	.to('.call_out_container', 0.75,{x:'+=' + callOutWidth, ease:"Cubic.easeInOut"}, "coIn+=0.0")
		// 	// return tl;
		// }

		gsap.set(calloutFrame, {opacity:1});
		gsap.to(call_out, 0.75,{x:'-=' + callOutWidth, ease:"Cubic.easeInOut"});
		gsap.to('.call_out_container', 0.75,{x:'+=' + callOutWidth, ease:"Cubic.easeInOut"}, "coIn+=0.0")
		gsap.to(borderGlow, 1, {alpha:1, ease:"Cubic.easeInOut"});	
	};
	///calloutBubbleOut anim
	function calloutBubbleOut(f) {
		// console.log('bubbleStatus: ' + bubbleStatus);
		if(callOnOut[f] == 'callout' && bubbleStatus =='on'){
			bubbleStatus ='out';
			const tl = gsap.timeline();
			tl	
			.add("coOut")
			.to(call_out, 0.3,{x:'+=' + callOutWidth, ease:"Cubic.easeInOut"}, "coOut+=0.0")
			.to('.call_out_container', 0.3,{x:'-=' + callOutWidth, ease:"Cubic.easeInOut"}, "coOut+=0.0")
			// return tl;
		}
	};

	function startAnimation(){
		// Code for animation		
		timeline.play();
	};

	function onAnimationComplete(){
		// Log duration of timeline
		console.log( 'Animation Duration: ' + timeline.time() + 's' );
		endFrameReached = true;

	};

	function onAnimationComplete_10G(){
		// Log duration of timeline
		// console.log( 'Logo 10G Animation Duration: ' + logo10g_timeline.time() + 's' );

	};

	function fireReportingEvent() {
        let reportingDimensions = [
            myFT.instantAds.offerPrice_reporting,
            myFT.instantAds.cta_reporting,
            myFT.instantAds.offer_reporting,
        ];
        let trimmedReportingDimensions = reportingDimensions.map((s) => s.trim());
        let validReportingDimension = trimmedReportingDimensions.every(
            (s) => s.length > 0
        );
        let reportingLabel = trimmedReportingDimensions.join("_");
        if (validReportingDimension) {
            Tracker.impressionTrackEvent(reportingLabel);
        }
        // For QA and Dev
        if (inPreviewENV()) {
            logToConsole(validReportingDimension, reportingLabel, reportingDimensions)
            
        }
    }

    function logToConsole(valid, label, dimensions) {
        if (valid) {
            console.log("Fired FT Product and Valid Reporting Label: "+ label);
            console.table({"FT_product": {"Offer Price": dimensions[0], "CTA": dimensions[1], "Offer Type": dimensions[2]}})
        } else {
            console.warn("Did not fire FT Product and Invalid Reporting Lable: " + label)
            console.table({"FT_product": {"Offer Price": dimensions[0], "CTA": dimensions[1], "Offer Type": dimensions[2]}})
        }
    }

    function inPreviewENV() {
        if (window.document.referrer.includes("creativepreview.flashtalking.net") 
            || window.parent.document.referrer.includes("creativepreview.flashtalking.net") 
            || document.location.hostname == ''
            || document.location.hostname == 'localhost'
            || document.location.hostname == '127.0.0.1') {
            return true
        } else {
            return false
        }
    }
}