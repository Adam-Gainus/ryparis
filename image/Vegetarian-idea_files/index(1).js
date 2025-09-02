function init(){
	// converts all div IDs to vars lol
	const width = 300;
	const height = 600;
	let timeline;
	let logo_EFx;
	let logo_EFy;
	const creative = myFT.instantAds.creative.toLowerCase();
	
	IDsToVars();

	// POPULATE IMAGES
	insertImage(logo, myFT.instantAds.logo, myFT.instantAds.logo_style, true);
	insertImage(logo_ef, myFT.instantAds.logo_ef, myFT.instantAds.logo_ef_style, true);
	insertImage(bg, myFT.instantAds.bg, myFT.instantAds.bg_style, true);
	insertImage(bg_overlay, myFT.instantAds.extra_image, myFT.instantAds.extra_image_style, true);
	insertImage(bg_ef, myFT.instantAds.bg_ef, myFT.instantAds.bg_ef_style, true);
	// insertSVG(holder_wifi, "images/booming_WiFi_icon.svg");
  	// insertSVG(holder_wifi2, "images/booming_WiFi_icon2.svg");
	insertImage(ef_image, myFT.instantAds.ef_image, myFT.instantAds.ef_image_style, true);

	// POPULATE COPY( and their styling if declared in manifest.js )
	insertCopy(f1_copy, myFT.instantAds.f1_copy, myFT.instantAds.f1_copy_style);
	insertCopy(f1_copy_2, myFT.instantAds.f1_copy_2, myFT.instantAds.f1_copy_2_style);
	insertCopy(f2_copy, myFT.instantAds.f2_copy, myFT.instantAds.f2_copy_style);
	insertCopy(f2_copy_2, myFT.instantAds.f2_copy_2, myFT.instantAds.f2_copy_2_style);
	insertCopy(f2_copy_3, myFT.instantAds.f2_copy_3, myFT.instantAds.f2_copy_3_style);
	insertCopy(f3_copy, myFT.instantAds.f3_copy, myFT.instantAds.f3_copy_style);
	insertCopy(ef_copy, myFT.instantAds.ef_copy, myFT.instantAds.ef_copy_style);
	insertCopy(ef_sub_copy, myFT.instantAds.ef_sub_copy, myFT.instantAds.ef_sub_copy_style);
	insertCopy(extra_copy, myFT.instantAds.extra_copy, myFT.instantAds.extra_copy_style);
	
	insertCopy(legal, myFT.instantAds.legal, myFT.instantAds.legal_style);
	insertCopy(disclaimer_1, myFT.instantAds.disclaimer_1, myFT.instantAds.disclaimer_1_style);
	insertCopy(disclaimer_2, myFT.instantAds.disclaimer_2, myFT.instantAds.disclaimer_2_style);
	insertCopy(disclaimer_3, myFT.instantAds.disclaimer_3, myFT.instantAds.disclaimer_3_style);
	
	insertCopy(ctaCopy, myFT.instantAds.ctaCopy, myFT.instantAds.ctaCopy_style);

	insertCopy(offer_sideBar, myFT.instantAds.offer_sideBar, myFT.instantAds.offer_sideBar_style);
	insertCopy(offer_title, myFT.instantAds.offer_title, myFT.instantAds.offer_title_style);
	insertCopy(offer_dollarSign, myFT.instantAds.offer_dollarSign, myFT.instantAds.offer_dollarSign_style);
	insertCopy(offer_price, myFT.instantAds.offer_price, myFT.instantAds.offer_price_style);
	insertCopy(offer_cents, myFT.instantAds.offer_cents, myFT.instantAds.offer_cents_style);
	insertCopy(offer_terms, myFT.instantAds.offer_terms, myFT.instantAds.offer_terms_style);
	insertCopy(offer_agree, myFT.instantAds.offer_agree, myFT.instantAds.offer_agree_style);
	

	wrapper.className = 'show';
	initClickTag();
	myFT.on("load", function(){
		initPulse();
		timeline = new TimelineMax( {
			delay:.2,
			onComplete: onAnimationComplete,
			repeat:0,
			repeatDelay:0
		} );
		if (creative === 'no_offer') {
			timeline
				.add(initSet())
				.add(initBoomIntroAnimation())
				.add(noOfferAnimation());
		}    	
    	
		
		//initAnimation();
		startAnimation();
		fireReportingEvent();
	});
	function initSet() {
		gsap.set([bg_ef,holder_wifi,holder_wifi2, f1_copy, f1_copy_2, f2_copy, f2_copy_2, f2_copy_3, f3_copy, ef_copy, ef_sub_copy, extra_copy, offer_title, offer_dollarSign, offer_price, offer_terms, offer_agree, ctaBox, logo,logo_ef, legal,disclaimer_1,disclaimer_2,disclaimer_3, ef_image, offer_sideBar, bg_overlay], {alpha:0});
		gsap.set(['#bg_ef_mask',bg_ef], {transformOrigin:"50% 50%"});
		gsap.set(bg_ef, {scale:2});
		gsap.set([f1_copy, f1_copy_2, f3_copy], {y:"-=20"});
		gsap.set([ef_copy, ef_sub_copy, extra_copy], {x:"-=0"});
		gsap.set(holder_wifi, {x:103, y:354, scale:1.8});
		gsap.set(holder_wifi2, { x: 102, y: 363, scale: 3.3 });
		gsap.set('#bg_ef_mask', {scaleY: 0, scaleX: 1});
		gsap.set(bg_ef, {scaleY: 1, scaleX: 1});
		gsap.set([ctaCopy], {scale: 1});
		gsap.set(animation_container, {y:-82});
		gsap.set([f2_copy, f2_copy_2, f2_copy_3], {alpha:1})


	};

	function initBoomIntroAnimation() {

		timeline.pause();
	
		timeline.add([
			gsap.to([logo,holder_wifi], .6, {alpha:1, ease:Cubic.easeInOut, delay:.2}),
			gsap.delayedCall(.2, function(){
				startPulse();
			}),
			
			gsap.delayedCall(2.5, function(){
				gotoExitFrame();
			}),
			
			
		])
	};

	function noOfferAnimation() {
		let spans1 = document.querySelectorAll('#f2_copy span');
		let spans2 = document.querySelectorAll('#f2_copy_2 span');
		let spans3 = document.querySelectorAll('#f2_copy_3 span');
		let f2_spans = [...spans1, ...spans2, ...spans3];

		for(let i = 0; i < f2_spans.length; i ++){
			gsap.set(f2_spans[i], {y:"-=20", alpha:0});
		}

		// Using F1 and F2 Copy here the end frames.
		let tl = gsap.timeline({delay: .5});
		tl.to([f1_copy, f1_copy_2], 0.5, {alpha:1, y:"+=20", ease: "power3.inOut", stagger: {amount: 0.1, from: 1}})
			.to(bg_overlay, 0.5, {alpha:1, ease:"power3.easeInOut"}, "-=.7")
			.to([f1_copy, f1_copy_2], 0.5, {alpha:0, y:"+=20", ease: "power3.inOut", stagger: {amount: 0.1, from: 1}, delay: 1.5})
			.to(f2_spans, 0.5, {alpha:1, y:"+=20", ease: "power3.inOut", stagger: {amount: 0.2, from: 5}, onStart:function(){
				gsap.set(f2_copy, {alpha:1});
			}})
			.to(logo, 0.5, {y:0, ease:"power3.inOut"}, "-=.7")
			.to(disclaimer_3, 0.5, {alpha:1, ease:"power3.inOut"}, "-=.4")
			.to(f2_spans, 0.5, {alpha:0, y:"+=20", ease: "power3.inOut", stagger: {amount: 0.1, from: 2}, delay: 1.5})
			.to(disclaimer_3, 0.5, {alpha:0, ease:"power3.inOut"}, "-=.5")
			.to(logo, 0.5, {alpha:0, ease:"power3.inOut"}, "-=0")
			.to(["#bg_ef_mask"], 0.5, {alpha:1, scale:1, ease:"power3.inOut", onStart:function(){
				gsap.set(bg_ef, {alpha:1});
			}}, "-=.6")
			.to(logo_ef, 0.5, {alpha:1, ease:"power3.inOut"}, "-=.4")
			.to([ef_copy, legal, ef_image, ef_sub_copy], 0.5, {alpha:1, ease:"power3.inOut"}, "-=.3")
			.to(ctaBox, 0.5, {alpha:1, scale:1, transformOrigin: "center center", ease:"power3.inOut"}, "-=.4")

		return tl;

	}


	function IDsToVars(){
		var allElements = document.getElementsByTagName("*");

		for (var q = 0; q<allElements.length; q++){
			var el = allElements[q];
			if (el.id){
				window[el.id]=document.getElementById(el.id);
				el.style.position = "absolute";
				
			}
		}
	};

	function initClickTag () {

		myFT.applyClickTag(wrapper, 1);

		wrapper.onmouseover = function(){
			
		};

		wrapper.onmouseout = function(){
			
		}

	};

	function insertCopy(_target, _copy, _style){

		var _breakStr = _style.split(',');
		var _len = _breakStr.length;

		_target.innerHTML = _copy;

		var _styleValue;

		for(var i = 0; i < _len; i ++){

			var _a;

			if(_target === ctaCopy){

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

			}
			if(_breakStr[i].search('posX:') > -1){
				

				_a = _breakStr[i].indexOf(':');
				_styleValue = _breakStr[i].slice(_a + 1);
				_target.style.left = _styleValue + 'px';
				
			}else if(_breakStr[i].search('posY:') > -1){
				
				_a = _breakStr[i].indexOf(':');
				_styleValue = _breakStr[i].slice(_a + 1);
				_target.style.top = _styleValue + 'px';
				
			
			}else if(_breakStr[i].search('fontSize:') > -1){
				
				_a = _breakStr[i].indexOf(':');
				_styleValue = _breakStr[i].slice(_a + 1);
				_target.style.fontSize = _styleValue + "px";
			
			}else if(_breakStr[i].search('lineHeight:') > -1){
				
				_a = _breakStr[i].indexOf(':');
				_styleValue = _breakStr[i].slice(_a + 1);
				_target.style.lineHeight = _styleValue + "px";
			
			}else if(_breakStr[i].search('letterSpacing:') > -1){
				
				_a = _breakStr[i].indexOf(':');
				_styleValue = _breakStr[i].slice(_a + 1);
				_target.style.letterSpacing = _styleValue + "px";
			
			}else if(_breakStr[i].search('textAlign') > -1){

				_a = _breakStr[i].indexOf(':');
				_styleValue = _breakStr[i].slice(_a + 1);
				_target.style.textAlign = _styleValue;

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
			
			}

		}

	}

	function insertImage(_target, _img, _imgStyle, _isBackground){
		if(_isBackground === true){
			_target.style.backgroundSize = 'contain';
			_target.style.backgroundImage = "url('" + _img + "')";
		}else{
			_target.innerHTML = '<img src="' + _img + '" />';
		}

		let _img_breakStr = _imgStyle.split(',');
		let _img_len = _img_breakStr.length;

		let _img_styleValue;

		for(let i = 0; i < _img_len; i ++){
//console.log(_img_breakStr[i]);
			let _a;

			if(_img_breakStr[i].search('scale:') > -1){
				
				_a = _img_breakStr[i].indexOf(':');
				_img_styleValue = _img_breakStr[i].slice(_a + 1);
				TweenMax.set(_target, {scale:_img_styleValue});
				
			}else if(_img_breakStr[i].search('EFposX:') > -1){
				_a = _img_breakStr[i].indexOf(':');
				logo_EFx = _img_breakStr[i].slice(_a + 1);
				
			}else if(_img_breakStr[i].search('EFposY:') > -1){
				_a = _img_breakStr[i].indexOf(':');
				logo_EFy = _img_breakStr[i].slice(_a + 1);
				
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

	function startAnimation(){
		// Code for animation		
		timeline.play();
	};

	function onAnimationComplete(){
		// Log duration of timeline
		console.log( 'Animation Duration: ' + timeline.time() + 's' );
	};

	function animate_wifi(){
		let h_wifi = document.getElementById('svg_holder_wifi');
		let svg_wifi = h_wifi.getSVGDocument();
		let glow_elems = [];
		let wifi_elems = [];

		for(let i = 0; i < 5; i ++){
			glow_elems.push(svg_wifi.getElementById('eglow' + (i + 1)));
			wifi_elems.push(svg_wifi.getElementById('e' + (i + 1)));
		}

		gsap.set(svg_wifi.getElementById('glow'), {alpha:1});
		gsap.set([wifi_elems[4]], {y:1, scale:.9, alpha:0, transformOrigin:"50% 50%"})
		gsap.set([glow_elems[4]], {scale:.9, alpha:0, transformOrigin:"50% 50%"});

		gsap.to(svg_wifi.getElementById('wifi_elems'), .6, {alpha:1, ease:Cubic.easeInOut});


		for(let d = 0; d < glow_elems.length; d ++){
			gsap.set(glow_elems[d], {alpha:0, y:3});
			if(d < glow_elems.length - 1){
				gsap.set(wifi_elems[d], {alpha:.8});
			}
			
		}

		for (let c = 0; c < glow_elems.length; c++ ) {
			//gsap.to(wifi_elems[c], .5, {alpha:1, ease:Cubic.easeInOut, delay:c * .1})
			gsap.to(glow_elems[c], .5, {alpha:1, ease:Cubic.easeInOut, delay:c * .1, onComplete:function(){
				let _g = glow_elems[c];
				let _e = wifi_elems[c];
				if(c < glow_elems.length - 1){
					gsap.to(_e, .6, {alpha:0, ease:Cubic.easeOut});
					gsap.to(_g, .4, {alpha:0, ease:Cubic.easeOut});
				}else{
					gsap.to( [_e], .5, {y:0, alpha:1, scale:1, ease:Cubic.easeOut, delay:0});
					gsap.to( [_g], .5, {y:0, alpha:1, scale:1, ease:Cubic.easeOut, delay:0});
					
				}
				
			}});
			if(c < glow_elems.length - 1){
				gsap.to(wifi_elems[c], .5, {alpha:1, ease:Cubic.easeInOut, delay:c * .1});
			}
		}

	}

	function animate_wifi_white() {
		let h_wifi = document.getElementById("svg_holder_wifi2");
		let svg_wifi = h_wifi.getSVGDocument();
		let glow_elems = [];
		let wifi_elems = [];
		let wifi_bright_elems = [];
	
		for (let i = 0; i < 5; i++) {
		  glow_elems.push(svg_wifi.getElementById("eglow" + (i + 1)));
		  wifi_elems.push(svg_wifi.getElementById("e" + (i + 1)));
		  wifi_bright_elems.push(svg_wifi.getElementById("b" + (i + 1)));
		}
	
		gsap.set(svg_wifi.getElementById("glow"), { alpha: 1 });
		gsap.set([wifi_elems[4]], {
		  y: 1,
		  scale: 0.9,
		  alpha: 0,
		  transformOrigin: "50% 50%",
		});
		gsap.set([wifi_bright_elems[4]], {
		  y: 1,
		  scale: 0.9,
		  alpha: 0,
		  transformOrigin: "50% 50%",
		});
		gsap.set([glow_elems[4]], {
		  scale: 0.9,
		  alpha: 0,
		  transformOrigin: "50% 50%",
		});
	
		gsap.to(svg_wifi.getElementById("wifi_elems"), 0.6, {
		  alpha: 1,
		  ease: Cubic.easeInOut,
		});
	
		for (let d = 0; d < glow_elems.length; d++) {
		  gsap.set(glow_elems[d], { alpha: 0, y: 3 });
		  gsap.set(wifi_bright_elems[d], { alpha: 0, y: 0 });
		  if (d < glow_elems.length - 1) {
			gsap.set(wifi_elems[d], { alpha: 0.8 });
		  }
		}
	
		for (let c = 0; c < glow_elems.length; c++) {
		  gsap.to(glow_elems[c], 0.5, {
			alpha: 1,
			ease: Cubic.easeInOut,
			delay: c * 0.1,
			onComplete: function () {
			  let _g = glow_elems[c];
			  let _e = wifi_elems[c];
			  let _f = wifi_bright_elems[c];
			  if (c < glow_elems.length - 1) {
				gsap.to(_e, 0.6, { alpha: 0.8, ease: Cubic.easeOut });
				gsap.to(_g, 0.4, { alpha: 0, ease: Cubic.easeOut });
				gsap.to(_f, 0.4, { alpha: 0, ease: Cubic.easeOut });
			  } else {
				gsap.to([_e, _g], 0.5, {
				  y: 0,
				  alpha: 1,
				  scale: 1,
				  ease: Cubic.easeOut,
				  delay: 0,
				});
			  }
			},
		  });
		  if (c < glow_elems.length - 1) {
			gsap.to(wifi_bright_elems[c], 0.5, {
			  alpha: 1,
			  ease: Cubic.easeInOut,
			  delay: c * 0.1,
			});
			gsap.to(wifi_elems[c], 0.5, {
			  alpha: 1,
			  ease: Cubic.easeInOut,
			  delay: c * 0.1,
			});
		  }
		}
	  }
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
	