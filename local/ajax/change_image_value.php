<?require($_SERVER["DOCUMENT_ROOT"] . "/bitrix/modules/main/include/prolog_before.php"); ?>
<?
CModule::IncludeModule('iblock');
$editGroup = false;
if (str_contains($_POST['name'], 'group')) {
	$editGroup = true;
	$nVal = $_POST['name'];
} else {
	$nVal = str_replace("text", "", $_POST['name']);
}
$formImage = CIBlockElement::GetList (
	Array("ID" => "ASC"),
	Array("IBLOCK_ID" => 5, "ID" => $_POST['id']),
	false,
	false,
	Array(
		'ID', 
		'NAME',
		'PREVIEW_TEXT',
		'DETAIL_TEXT',
	)
);
while($arFields = $formImage->GetNext()){
	if(!empty($arFields["DETAIL_TEXT"])){
		$arForm = $arFields["DETAIL_TEXT"];
	} else {
		$arForm = $arFields["PREVIEW_TEXT"];
	}
	$arForm = json_decode($arForm, true) ?? [];
	if($editGroup == true){
		$editForm = array_reverse($arForm, true);
		foreach($editForm as $key => $v) {
			if($v['name'] == $nVal) {
				$arForm[$key]['text'] = $_POST['text'];
				break;
			}
		}
	} else {
		$arForm[$nVal]['text'] = $_POST['text'];
	}
	$arForm = json_encode($arForm);
}

$el = new CIBlockElement;

$arLoadProductArray = array(
	"DETAIL_TEXT_TYPE" =>"html",
	"DETAIL_TEXT" => $arForm,
);
// с помощью Add обновляем элемент
if ($newElement = $el->Update($_POST['id'], $arLoadProductArray)) {
    echo "Элемент обновлен: " . $newElement;
} else {
    echo "Error: " . $el->LAST_ERROR;
}?>
<?require($_SERVER["DOCUMENT_ROOT"]."/bitrix/modules/main/include/epilog_after.php");?>